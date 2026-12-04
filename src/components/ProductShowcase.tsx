import SectionIntro from "@/components/SectionIntro";
import SeoImage from "@/components/SeoImage";

const shots = [
  {
    src: "/images/product/shiftfield-dashboard.webp",
    alt: "Shiftfield employee dashboard showing clock-in, monthly attendance and hours worked",
    title: "Shiftfield - Employee Dashboard",
    width: 1600,
    height: 726,
    label: "Employee dashboard",
    caption: "Clock in and out, track monthly attendance and see hours worked for the last seven days.",
  },
  {
    src: "/images/product/shiftfield-team-attendance.webp",
    alt: "Shiftfield team attendance table listing employees with present, late and not checked-in status",
    title: "Shiftfield - Team Attendance",
    width: 1600,
    height: 730,
    label: "Team attendance",
    caption: "See who is present, late, on leave or absent for any day, filtered by department.",
  },
  {
    src: "/images/product/shiftfield-reports.webp",
    alt: "Shiftfield reports with attendance rate, late arrivals, absences and daily attendance chart",
    title: "Shiftfield - Reports",
    width: 1600,
    height: 729,
    label: "Reports",
    caption: "Attendance rate, late arrivals, absences and leave days, with a daily attendance chart.",
  },
];

const highlights = [
  "Check in and out with one tap",
  "Leave requests and approvals",
  "Team attendance and office board",
  "Reports with CSV export",
];

export default function ProductShowcase() {
  const [hero, ...rest] = shots;

  return (
    <section
      id="product"
      className="scroll-mt-24 bg-paper py-20 md:py-28"
      aria-labelledby="product-heading"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Product"
          title="Shiftfield"
          headingId="product-heading"
          description="A web and Android app for attendance, leave and people operations. Employees check in and request leave. HR and admins manage people, approvals and reports."
        />

        <ul className="mb-12 flex flex-wrap gap-2" aria-label="Key features">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-elevated px-3 py-1.5 text-xs text-muted md:text-sm"
            >
              {item}
            </li>
          ))}
        </ul>

        <figure className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-sm">
          <SeoImage
            src={hero.src}
            alt={hero.alt}
            title={hero.title}
            width={hero.width}
            height={hero.height}
            loading="lazy"
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="h-auto w-full"
          />
          <figcaption className="border-t border-line px-5 py-4 text-sm text-muted md:px-6">
            <span className="font-medium text-ink">{hero.label}.</span> {hero.caption}
          </figcaption>
        </figure>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-8">
          {rest.map((shot) => (
            <figure
              key={shot.src}
              className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-sm"
            >
              <SeoImage
                src={shot.src}
                alt={shot.alt}
                title={shot.title}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-line px-5 py-4 text-sm text-muted">
                <span className="font-medium text-ink">{shot.label}.</span> {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
