/** Clips load and play only while someone looks at them. With less motion they wait for a click. */
const clips = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const clip = target as HTMLVideoElement;
      if (isIntersecting) clip.play().catch(() => (clip.controls = true));
      else clip.pause();
    }
  },
  { threshold: 0.3 },
);

document.addEventListener("astro:page-load", () => {
  clips.disconnect();
  for (const clip of document.querySelectorAll("video"))
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) clip.controls = true;
    else clips.observe(clip);
});
