import { skylineSvg } from "@/lib/skyline";

export const dynamic = "force-static";

export function GET() {
  return new Response(skylineSvg(), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
    },
  });
}
