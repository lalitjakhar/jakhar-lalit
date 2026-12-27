import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="wrap write">
      <div>
        <h1>Nothing at this address</h1>
        <p className="me__lead">The link may be old or mistyped.</p>
        <Link href="/#portfolio" className="press">
          See all case studies
        </Link>
      </div>
    </div>
  );
}
