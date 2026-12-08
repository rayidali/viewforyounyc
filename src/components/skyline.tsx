/**
 * Hand-drawn NYC skyline. The drawing is generated in src/lib/skyline.ts and
 * served from /skyline.svg, so it is cached by the browser and loads lazily
 * instead of weighing down the page's HTML.
 */
export default function Skyline({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/skyline.svg"
      alt="Hand-drawn New York City skyline with the Brooklyn Bridge"
      width={1440}
      height={284}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
