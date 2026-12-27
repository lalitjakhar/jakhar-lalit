import { casePath, CASES, type CaseStudy } from "@/data/cases";
import {
  absoluteUrl,
  HIRE_SITE,
  MAIN_SITE,
  PERSON,
  PORTRAIT,
  PROFILES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_UPDATED,
  SITE_URL,
} from "@/data/site";

/** All three portfolio sites describe one person, so they share one id. */
export const PERSON_ID = `${MAIN_SITE}#person`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON.name,
  alternateName: "Lalit Kumar Jakhar",
  jobTitle: PERSON.role,
  url: MAIN_SITE,
  email: PERSON.email,
  image: absoluteUrl(PORTRAIT.src),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  sameAs: [SITE_URL, HIRE_SITE, ...PROFILES.map((profile) => profile.url)],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en-IN",
  publisher: { "@id": PERSON_ID },
};

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/#cases`,
        url: SITE_URL,
        name: SITE_NAME,
        isPartOf: { "@id": website["@id"] },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: CASES.map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(casePath(study)),
            name: study.title,
          })),
        },
      },
    ],
  };
}

export function aboutSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: absoluteUrl("/about"),
        name: "About Lalit Jakhar",
        dateModified: SITE_UPDATED,
        mainEntity: { "@id": PERSON_ID },
      },
      person,
    ],
  };
}

export function caseSchema(study: CaseStudy) {
  const url = absoluteUrl(casePath(study));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.description,
        url,
        mainEntityOfPage: url,
        image: study.images.map((image) => absoluteUrl(image.src)),
        datePublished: SITE_UPDATED,
        dateModified: SITE_UPDATED,
        inLanguage: "en-IN",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        about: { "@type": "WebSite", name: study.name, url: study.url },
        isPartOf: { "@id": website["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Case studies", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
      person,
    ],
  };
}
