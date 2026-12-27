import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { aboutSchema } from "@/data/schema";
import { MAIN_SITE, PERSON, PORTRAIT, SHARE_IMAGES } from "@/data/site";

const title = "About Lalit Jakhar, Frontend Engineer in Jaipur";
const description =
  "Lalit Jakhar is a frontend engineer in Jaipur, India. How he works, where he has worked since 2022, and the tools he uses to build with React and Next.js.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title, description, images: SHARE_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

const HABITS = [
  {
    name: "Start with the page’s one question",
    text: "Every screen has something the visitor came to find out. I settle that before the layout, and put the answer first.",
  },
  {
    name: "Build the smallest screen early",
    text: "A phone shows what matters and what was only filling space. The wide layout is easier once that is known.",
  },
  {
    name: "Type the data, then draw it",
    text: "TypeScript describes what each component receives, so the next person can change it without guessing.",
  },
  {
    name: "Weigh the page",
    text: "Images are sized for where they appear, and scripts have to earn their place.",
  },
];

const ROLES = [
  { when: "Oct 2024 to now", where: "Kroolo", what: "Frontend Web Developer" },
  { when: "Feb 2024 to now", where: "Zyneto Global Technologies", what: "Frontend Developer" },
  { when: "Sep 2022 to Feb 2024", where: "GOHASHINCLUDE PVT. LTD.", what: "Frontend Developer" },
  {
    when: "Jun 2025",
    where: "Maharishi Arvind Institute of Science & Management",
    what: "BCA, Computer Science",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema()} />
      <div className="wrap me">
        <div className="me__text">
          <h1>I build the part people touch</h1>
          <p className="me__lead">
            I am Lalit Jakhar, a frontend engineer in Jaipur. I work in React,
            Next.js and TypeScript, mostly on company sites and product interfaces.
          </p>
          <p>
            This site is where I explain the work. For a shorter introduction, see{" "}
            <a href={MAIN_SITE}>my main site</a>, or open{" "}
            <a href={PERSON.resume} target="_blank" rel="noopener noreferrer">
              my resume
            </a>
            .
          </p>
        </div>
        <Image
          src={PORTRAIT.src}
          alt={PORTRAIT.alt}
          title={PORTRAIT.title}
          width={PORTRAIT.width}
          height={PORTRAIT.height}
          priority
          unoptimized
        />
      </div>

      <section className="band" aria-labelledby="habits-title">
        <div className="wrap band__in">
          <h2 id="habits-title">How I work</h2>
          <dl className="parts">
            {HABITS.map((habit) => (
              <div key={habit.name}>
                <dt>{habit.name}</dt>
                <dd>{habit.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap roles" aria-labelledby="roles-title">
        <h2 id="roles-title">Where I have worked and studied</h2>
        <ul>
          {ROLES.map((role) => (
            <li key={role.where}>
              <span>{role.when}</span>
              <b>{role.where}</b>
              <span>{role.what}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
