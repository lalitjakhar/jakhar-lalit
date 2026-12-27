import type { MetadataRoute } from "next";
import { casePath, CASES } from "@/data/cases";
import { absoluteUrl, PORTRAIT, SITE_UPDATED, SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: SITE_UPDATED },
    ...CASES.map((study) => ({
      url: absoluteUrl(casePath(study)),
      lastModified: SITE_UPDATED,
      images: study.images.map((image) => absoluteUrl(image.src)),
    })),
    {
      url: absoluteUrl("/about"),
      lastModified: SITE_UPDATED,
      images: [absoluteUrl(PORTRAIT.src)],
    },
    { url: absoluteUrl("/contact"), lastModified: SITE_UPDATED },
  ];
}
