import { casePath, CASES } from "@/data/cases";
import { absoluteUrl, PORTRAIT, SITE_UPDATED, type SiteImage } from "@/data/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function entry(path: string, images: SiteImage[]): string {
  const items = images
    .map(
      (image) => `
    <image:image>
      <image:loc>${escapeXml(absoluteUrl(image.src))}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
      <image:caption>${escapeXml(image.alt)}</image:caption>
    </image:image>`
    )
    .join("");
  return `
  <url>
    <loc>${escapeXml(absoluteUrl(path))}</loc>
    <lastmod>${SITE_UPDATED}</lastmod>${items}
  </url>`;
}

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${CASES.map(
    (study) => entry(casePath(study), study.images)
  ).join("")}${entry("/about", [PORTRAIT])}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
