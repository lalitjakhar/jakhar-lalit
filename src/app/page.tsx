import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Scale from "@/components/Scale";
import Sundial from "@/components/Sundial";
import { casePath, CASES } from "@/data/cases";
import { homeSchema } from "@/data/schema";
import { SHARE_IMAGES, SITE_DESCRIPTION, SITE_TITLE } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION, images: SHARE_IMAGES },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: SHARE_IMAGES },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <section id="home" className="sky">
        <div className="sky__in">
          <h1>
            Lalit <br />
            Jakhar
            <span>Frontend case studies</span>
          </h1>
          <div className="sky__say">
            <p>
              Jaipur built a sundial the size of a building to get the time right.
              I bring that patience to interfaces, and write down how each one was
              made.
            </p>
            <Link href="#portfolio" className="press">
              Read the case studies
            </Link>
          </div>
          <Sundial />
        </div>
      </section>

      <section id="portfolio" className="index" aria-labelledby="index-title">
        <div className="wrap">
          <h2 id="index-title">Five projects, measured on one scale</h2>
          <ol>
            {CASES.map((study) => (
              <li key={study.slug} className="entry">
                <Image
                  src={study.images[0].src}
                  alt={study.images[0].alt}
                  title={study.images[0].title}
                  width={study.images[0].width}
                  height={study.images[0].height}
                  unoptimized
                />
                <div className="entry__text">
                  <h3>
                    <Link href={casePath(study)}>{study.name}</Link>
                  </h3>
                  <p className="entry__kind">{study.kind}</p>
                  <p>{study.line}</p>
                </div>
                <div className="entry__when">
                  <p>{study.period}</p>
                  <Scale study={study} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
