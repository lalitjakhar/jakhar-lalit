import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Scale from "@/components/Scale";
import { casePath, CASES } from "@/data/cases";
import { caseSchema } from "@/data/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASES.find((item) => item.slug === slug);
  if (!study) return {};
  const { src, width, height, alt } = study.images[0];
  const images = [{ url: src, width, height, alt }];
  return {
    title: { absolute: study.title },
    description: study.description,
    alternates: { canonical: casePath(study) },
    openGraph: {
      type: "article",
      url: casePath(study),
      title: study.title,
      description: study.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.description,
      images,
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const position = CASES.findIndex((item) => item.slug === slug);
  if (position === -1) notFound();
  const study = CASES[position];
  const next = CASES[(position + 1) % CASES.length];
  const [cover, ...shots] = study.images;

  return (
    <article className="case">
      <JsonLd data={caseSchema(study)} />
      <header className="case__head">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/#portfolio">Case studies</Link>
            <span aria-current="page">{study.name}</span>
          </nav>
          <h1>{study.heading}</h1>
          <p className="case__intro">{study.intro}</p>
        </div>
      </header>

      <div className="wrap case__cover">
        <Image
          src={cover.src}
          alt={cover.alt}
          title={cover.title}
          width={cover.width}
          height={cover.height}
          priority
          unoptimized
        />
      </div>

      <div className="wrap case__body">
        <aside className="facts" aria-label="Project facts">
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{study.role}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>
                {study.period}
                <Scale study={study} />
              </dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{study.stack.join(", ")}</dd>
            </div>
            <div>
              <dt>Live at</dt>
              <dd>
                <a href={study.url} target="_blank" rel="noopener noreferrer">
                  {study.host}
                </a>
              </dd>
            </div>
          </dl>
        </aside>

        <div className="story">
          {study.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section>
            <h2>{study.partsHeading}</h2>
            <dl className="parts">
              {study.parts.map((part) => (
                <div key={part.name}>
                  <dt>{part.name}</dt>
                  <dd>{part.text}</dd>
                </div>
              ))}
            </dl>
          </section>
          {shots.map((shot) => (
            <figure key={shot.src}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                unoptimized
              />
              <figcaption>{shot.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Link href={casePath(next)} className="onward">
        <span className="wrap">
          Next case study
          <b>{next.name}</b>
        </span>
      </Link>
    </article>
  );
}
