import { STICKERS, stickerSvg } from "@/lib/stickers";

// Every sticker is drawn once at build time and served as a static SVG file.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(STICKERS).map((name) => ({ file: `${name}.svg` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const svg = stickerSvg(file.replace(/\.svg$/, ""));
  if (!svg) return new Response("Not found", { status: 404 });
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
    },
  });
}
