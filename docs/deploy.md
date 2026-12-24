# Deploy

How the site gets to [alandev.io.vn](https://alandev.io.vn), and what to change to run it somewhere else.

## Anywhere

`pnpm build` writes plain static files to `dist/`, so any static host works. Set `SITE_URL` to where the site will live, so links and canonical addresses match:

```bash
SITE_URL=https://example.com pnpm build
```

A folder works too, as in `https://name.github.io/portfolio`.

## To alandev.io.vn

The site runs on a k3s cluster. Save the cluster's kubeconfig as `.secrets/kubeconfig.yaml` (Git ignores it), commit, then:

```bash
sh deploy.sh
```

1. It stops if the cluster does not answer, or if something is not committed yet.
2. It tests, checks the types and builds.
3. It commits `dist/` to the `release` branch, so no image registry is needed.
4. It rolls out two pods that download exactly that release. If the new pods fail, the old ones keep serving.
5. It looks at the real address to see that the new release is there.
6. It tells Bing and other search engines, through [IndexNow](https://www.indexnow.org), which pages have new words.

Cloudflare handles HTTPS in front. The site may weigh 15 MB at most, because every pod downloads all of it when it starts. The build stops above that.

To go back to the release before:

```bash
KUBECONFIG=.secrets/kubeconfig.yaml kubectl -n portfolio rollout undo deployment/site
```

## Domains

| Address                                                          | What runs there                                                                           |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [alandev.io.vn](https://alandev.io.vn)                           | This repository                                                                           |
| [studio3d.alandev.io.vn](https://studio3d.alandev.io.vn)         | [aaa-studio](https://github.com/nguyenbinhanltv/aaa-studio)                               |
| [soul-stealer.alandev.io.vn](https://soul-stealer.alandev.io.vn) | [soul-stealer-rpg](https://github.com/nguyenbinhanltv/soul-stealer-rpg)                   |
| [huang-tian.alandev.io.vn](https://huang-tian.alandev.io.vn)     | [huang-tian-against-heaven](https://github.com/nguyenbinhanltv/huang-tian-against-heaven) |

## Another domain, or your own cluster

| Change                                     | Where                                                 |
| ------------------------------------------ | ----------------------------------------------------- |
| The address of the site                    | `SITE_URL` in `deploy.sh`                             |
| The host that the ingress answers to       | `k8s/ingress.yaml`, also its class if it is not nginx |
| The repository that the pods download from | `k8s/site.yaml`. It has to be public                  |
| The key for IndexNow                       | `public/indexnow-<key>.txt`, with the key as its text |
| The name, the links and the words          | `src/content`                                         |

nginx is set up in `k8s/nginx.conf`: files with a hash in their name are kept for a year, everything else is asked for again on every visit.
