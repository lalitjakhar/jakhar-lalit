export const SITE_URL = "https://jakhar-lalit.vercel.app";
export const MAIN_SITE = "https://lalit-kumar-jakhar.vercel.app";
export const HIRE_SITE = "https://lalit-jakhar.vercel.app";
export const SITE_UPDATED = "2026-12-27";

export const SITE_NAME = "Lalit Jakhar Case Studies";
export const SITE_TITLE = "Frontend Case Studies in React & Next.js | Lalit Jakhar";
export const SITE_DESCRIPTION =
  "Five frontend case studies by Lalit Jakhar: how the Kroolo, Zyneto, Cheelgadi, NDC Oman and Shiftfield interfaces are organised and built with Next.js.";

export const PERSON = {
  name: "Lalit Jakhar",
  role: "Frontend engineer",
  email: "lalit25jakhar@gmail.com",
  phone: "+91 8690843263",
  resume:
    "https://drive.google.com/file/d/1pO_q5OOA08YJTT3WHtadr_bIFeJFdRKa/view?usp=sharing",
};

export const PROFILES = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/lalitjakhar/" },
  { name: "GitHub", url: "https://github.com/lalitjakhar" },
  { name: "Instagram", url: "https://www.instagram.com/lalitjakhar_/" },
  { name: "Facebook", url: "https://www.facebook.com/lalit.choudhary25" },
];

export interface SiteImage {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
}

export const PORTRAIT: SiteImage = {
  src: "/images/lalit-jakhar-about-2.webp",
  alt: "Portrait of Lalit Jakhar, frontend engineer in Jaipur",
  title: "Lalit Jakhar",
  width: 1024,
  height: 1536,
};

export const OG_IMAGE: SiteImage = {
  src: "/images/og-lalit-jakhar-case-studies.jpg",
  alt: "Sundial drawing with the name Lalit Jakhar, frontend case studies",
  title: "Lalit Jakhar, frontend case studies",
  width: 1200,
  height: 630,
};

/** A page that sets its own openGraph data replaces the layout's, so it needs this too. */
export const SHARE_IMAGES = [
  {
    url: OG_IMAGE.src,
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
    alt: OG_IMAGE.alt,
  },
];

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
