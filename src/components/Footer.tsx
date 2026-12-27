import Link from "next/link";
import { casePath, CASES } from "@/data/cases";
import { HIRE_SITE, MAIN_SITE, PERSON, PROFILES } from "@/data/site";

export default function Footer() {
  return (
    <footer className="end">
      <div className="wrap">
        <p className="end__ask">
          Working on something similar?{" "}
          <Link href="/contact">Tell me about it</Link>
        </p>
        <div className="end__cols">
          <ul aria-label="Case studies">
            {CASES.map((study) => (
              <li key={study.slug}>
                <Link href={casePath(study)}>{study.name}</Link>
              </li>
            ))}
          </ul>
          <ul aria-label="Profiles">
            {PROFILES.map((profile) => (
              <li key={profile.name}>
                <a href={profile.url} target="_blank" rel="me noopener noreferrer">
                  {profile.name}
                </a>
              </li>
            ))}
          </ul>
          <ul aria-label="More from Lalit Jakhar">
            <li>
              <a href={MAIN_SITE}>Main site</a>
            </li>
            <li>
              <a href={HIRE_SITE}>Hire me</a>
            </li>
            <li>
              <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            </li>
            <li>Jaipur, Rajasthan, India</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
