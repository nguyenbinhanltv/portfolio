#!/bin/sh
# Tests, builds and releases the site, then rolls it out to the k3s cluster behind alandev.io.vn.
# Needs the cluster's kubeconfig at .secrets/kubeconfig.yaml, which Git ignores.
set -e
cd "$(dirname "$0")"
export SITE_URL=https://alandev.io.vn
# Always this file, never the kubectl default: other clusters live there.
export KUBECONFIG="${SITE_KUBECONFIG:-$PWD/.secrets/kubeconfig.yaml}"

fail() {
  echo "$1" >&2
  exit 1
}
[ -s "$KUBECONFIG" ] || fail "Put the cluster's kubeconfig at .secrets/kubeconfig.yaml first."
chmod 600 "$KUBECONFIG"
server=$(kubectl config view --minify -o 'jsonpath={.clusters[0].cluster.server}')
echo "Cluster: $server"
case "$server" in
  *127.0.0.1* | *localhost* | *0.0.0.0*)
    [ -n "$SITE_KUBECONFIG" ] || fail "k3s writes 127.0.0.1 as the server. Change it to the address of your server."
    ;;
esac
kubectl get namespaces --request-timeout=10s >/dev/null || fail "The cluster does not answer."
kubectl get ingressclass nginx >/dev/null ||
  fail "The cluster has no ingress class named nginx. Change ingressClassName in k8s/ingress.yaml."
[ -z "$(git status --porcelain)" ] || fail "Commit your changes first, so the live site always matches a commit."

pnpm test &
tests=$!
pnpm check &
types=$!
pnpm build
wait "$tests"
wait "$types"

# Commit dist to the release branch, without touching the working folder.
git fetch -q origin
parent=$(git rev-parse -q --verify refs/remotes/origin/release || true)
index=$(mktemp -d)
trap 'rm -rf "$index"' EXIT
git_dir=$(git rev-parse --absolute-git-dir)
(cd dist && GIT_INDEX_FILE="$index/index" git --git-dir="$git_dir" --work-tree=. add -A -f .)
tree=$(GIT_INDEX_FILE="$index/index" git write-tree)
if [ -n "$parent" ] && [ "$tree" = "$(git rev-parse "$parent^{tree}")" ]; then
  release=$parent
else
  release=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Release $(git rev-parse --short HEAD)")
  git push -q origin "$release:refs/heads/release"
fi

kubectl kustomize k8s | sed "s/RELEASE/$release/" | kubectl apply -f -
kubectl -n portfolio rollout status deployment/site --timeout=180s
echo "Undo: KUBECONFIG=.secrets/kubeconfig.yaml kubectl -n portfolio rollout undo deployment/site"
curl -fsS --max-time 15 "$SITE_URL/" | grep -q "$(basename dist/_astro/Page.*.css)" ||
  fail "The pods run release $release, but $SITE_URL does not show it. Check that the domain is routed to this cluster."
echo "Live: $SITE_URL/ (release $release)"

# Tell Bing and the others behind IndexNow which pages have new words: those with a new line in the
# sitemap. The key is public by design. It only shows that whoever asks can also write to the site.
[ "$release" = "$parent" ] && exit 0
git show "$parent:sitemap.xml" 2>/dev/null | sort >"$index/before" || true
pages=$(sort dist/sitemap.xml | comm -13 "$index/before" - | sed -n 's|.*<loc>\(.*\)</loc>.*|\1|p')
[ -n "$pages" ] || exit 0
key_file=$(cd public && ls indexnow-*.txt)
key=${key_file#indexnow-}
for page in $pages; do
  curl -sS -o /dev/null --max-time 10 -w "IndexNow %{http_code} $page\n" --get https://api.indexnow.org/indexnow \
    --data-urlencode "url=$page" --data-urlencode "key=${key%.txt}" --data-urlencode "keyLocation=$SITE_URL/$key_file" || true
done
