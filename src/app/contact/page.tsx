import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PERSON, SHARE_IMAGES } from "@/data/site";

const title = "Contact Lalit Jakhar, Frontend Engineer";
const description =
  "Write to Lalit Jakhar about a website, a product interface or a frontend role. Send the form, email or call. Based in Jaipur, India.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title, description, images: SHARE_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

export default function ContactPage() {
  return (
    <div className="wrap write">
      <div>
        <h1>Tell me about the project</h1>
        <p className="me__lead">
          A site, a product screen or a role on your team. A few lines are enough
          to start.
        </p>
        <p>
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
        <p>
          <a href={`tel:${PERSON.phone.replace(/\s/g, "")}`}>{PERSON.phone}</a>
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
