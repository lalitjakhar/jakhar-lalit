import type { SiteImage } from "@/data/site";

export interface CaseStudy {
  slug: string;
  name: string;
  kind: string;
  line: string;
  title: string;
  description: string;
  heading: string;
  role: string;
  period: string;
  /** Months on the shared scale, as [year, month]. No end means still running. */
  from: [number, number];
  to?: [number, number];
  stack: string[];
  url: string;
  host: string;
  intro: string;
  sections: { heading: string; text: string[] }[];
  partsHeading: string;
  parts: { name: string; text: string }[];
  images: SiteImage[];
}

export const CASES: CaseStudy[] = [
  {
    slug: "kroolo",
    name: "Kroolo",
    kind: "AI WorkOS website",
    line: "One public site that has to explain projects, docs, chat, search and AI agents.",
    title: "Kroolo Website Case Study: Next.js for an AI WorkOS",
    description:
      "How the Kroolo website explains a large AI workspace: separate pages for features, AI, industries and comparisons, built in Next.js and TypeScript.",
    heading: "Kroolo: explaining a very large product, one page at a time",
    role: "Frontend Web Developer",
    period: "Oct 2024 to now",
    from: [2024, 10],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://kroolo.com/",
    host: "kroolo.com",
    intro:
      "Kroolo puts projects, documents, chat, enterprise search and AI agents in one workspace. Its public website has a hard job: a visitor may care about only one of those, and still needs to understand the whole.",
    sections: [
      {
        heading: "My part",
        text: [
          "I build and refine the corporate site as a frontend web developer. That means responsive pages in Next.js and TypeScript, styled with Tailwind CSS, from components that can be reused as the product adds features.",
          "On-page SEO is part of the same work: one clear heading per page, titles that match what people search for, and regular audits.",
        ],
      },
      {
        heading: "The problem with a product this wide",
        text: [
          "If everything sits on one page, nobody finds the part they need. If every feature gets its own design, the site stops feeling like one product. The structure has to hold both: many addresses, one system.",
        ],
      },
    ],
    partsHeading: "How the live site is divided",
    parts: [
      { name: "Features", text: "Projects, docs, chats, sprints, whiteboards, forms and reports each have a page." },
      { name: "AI", text: "Agents, enterprise search, the model hub and governance are explained separately." },
      { name: "Industries", text: "Agencies, education, financial services and healthcare see their own use of the product." },
      { name: "Comparisons", text: "Pages that set Kroolo next to tools such as Asana, Jira, ClickUp and monday." },
    ],
    images: [
      {
        src: "/images/work/kroolo-website.webp",
        alt: "Kroolo homepage with the heading Your AI WorkOS, Infinite Possibilities",
        title: "Kroolo website homepage",
        width: 1400,
        height: 875,
      },
      {
        src: "/images/work/kroolo-website-2024.webp",
        alt: "The 2024 version of the Kroolo homepage",
        title: "Kroolo website in 2024",
        width: 1400,
        height: 748,
      },
    ],
  },
  {
    slug: "zyneto",
    name: "Zyneto",
    kind: "Software company website",
    line: "A services company with dozens of offers, organised so each one can be found.",
    title: "Zyneto Website Case Study: From Figma to Next.js",
    description:
      "How Lalit Jakhar turned Figma designs into the Zyneto Global Technologies website: services, industries, case studies and a blog in React and Next.js.",
    heading: "Zyneto: dozens of services, one way through them",
    role: "Frontend Developer",
    period: "Feb 2024 to now",
    from: [2024, 2],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI", "Figma"],
    url: "https://zyneto.com/",
    host: "zyneto.com",
    intro:
      "Zyneto Global Technologies builds AI systems, web apps and mobile apps for other companies. Its own website has to prove the point: a slow or confusing site would argue against the service it sells.",
    sections: [
      {
        heading: "My part",
        text: [
          "I turned the Figma designs into responsive React and Next.js pages, working with the design team. Two versions of the site have come out of that work, and the second is the one online today.",
          "I also structured the insights section: the article list, its filters and the cards, so long technical posts stay easy to scan.",
        ],
      },
      {
        heading: "What changed between versions",
        text: [
          "The first version led with services and a direct path to contact. The second gives more room to AI engineering and to case studies, with a clearer page structure and typed components throughout.",
        ],
      },
    ],
    partsHeading: "How the live site is divided",
    parts: [
      { name: "Services", text: "AI, backend and data, web, mobile and emerging technology, with a page for each offer." },
      { name: "Industries", text: "Logistics, healthcare, banking, education, food service and more." },
      { name: "Case studies", text: "Client projects written up with the problem and the decisions behind them." },
      { name: "Blog", text: "Articles on integration, automation and what software projects cost." },
    ],
    images: [
      {
        src: "/images/work/zyneto-website.webp",
        alt: "Zyneto homepage as it looks today",
        title: "Zyneto website homepage",
        width: 1400,
        height: 875,
      },
      {
        src: "/images/work/zyneto-website-2024.webp",
        alt: "The 2024 version of the Zyneto homepage",
        title: "Zyneto website in 2024",
        width: 1400,
        height: 765,
      },
    ],
  },
  {
    slug: "cheelgadi",
    name: "Cheelgadi",
    kind: "Restaurant, hotel and wedding venue",
    line: "Diners, hotel guests and wedding families arrive at one site and want different things.",
    title: "Cheelgadi Case Study: A Jaipur Hotel and Venue Website",
    description:
      "How the Cheelgadi website near Jaipur Airport serves diners, hotel guests and wedding families, with separate pages built in Next.js and TypeScript.",
    heading: "Cheelgadi: three kinds of guest at one front door",
    role: "Frontend Developer",
    period: "Jul to Sep 2026",
    from: [2026, 7],
    to: [2026, 9],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    url: "https://cheelgadi.com/",
    host: "cheelgadi.com",
    intro:
      "Cheelgadi began in 2005 as a vegetarian restaurant on Tonk Road in Jaipur. Today the same campus, close to the airport, also has hotel rooms, banquet halls and a marriage garden.",
    sections: [
      {
        heading: "My part",
        text: [
          "I designed and developed the responsive front end, working from Figma, in React and Next.js with TypeScript and Tailwind CSS.",
        ],
      },
      {
        heading: "Three visitors, three questions",
        text: [
          "Someone looking for dinner wants the menu and the way there. A traveller wants a room near the airport. A family planning a wedding wants to know how many people fit in the hall. None of them should have to read about the other two.",
          "So the homepage states the whole offer in one line, then sends each visitor to a page of their own. The two main buttons are the most common next steps: plan a visit, or open the menu.",
        ],
      },
    ],
    partsHeading: "How the live site is divided",
    parts: [
      { name: "Dining", text: "The restaurants and the full vegetarian menu." },
      { name: "Rooms", text: "Hotel rooms for families and travellers." },
      { name: "Events", text: "Banquet halls, the marriage garden and corporate events, each on its own page." },
      { name: "Gallery", text: "Photos of the campus, for people who decide by looking." },
    ],
    images: [
      {
        src: "/images/work/cheelgadi-website.webp",
        alt: "Cheelgadi homepage with the courtyard, and buttons to plan a visit or view the menu",
        title: "Cheelgadi website homepage",
        width: 1400,
        height: 875,
      },
    ],
  },
  {
    slug: "ndc-oman",
    name: "NDC Oman",
    kind: "Food and FMCG distributor",
    line: "A corporate site for bulk buyers in Oman, in English and Arabic.",
    title: "NDC Oman Case Study: A Distributor Website in Next.js",
    description:
      "How the National Distribution Company website in Oman presents products, partner brands and company information for bulk buyers, built with Next.js.",
    heading: "NDC Oman: a company site for people who buy by the pallet",
    role: "Frontend Developer",
    period: "Apr to Jul 2026",
    from: [2026, 4],
    to: [2026, 7],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://ndcmuscat.com/en",
    host: "ndcmuscat.com",
    intro:
      "National Distribution Company supplies food and everyday goods to hypermarkets, wholesalers, caterers, restaurants and shops across Oman. Its visitors are buyers and brands, not shoppers.",
    sections: [
      {
        heading: "My part",
        text: [
          "I built the responsive front end in Next.js and TypeScript with Tailwind CSS, and gave the pages a structure that search engines can follow.",
        ],
      },
      {
        heading: "Designing for a buyer",
        text: [
          "There is no cart here. A buyer wants to know what NDC carries, which brands it represents and who to call. A brand wants to see that the company is established. The first screen answers both, and one contact button stays in view.",
          "The site is offered in English and Arabic. Arabic reads from right to left, so layout has to be able to mirror and not only translate.",
        ],
      },
    ],
    partsHeading: "How the live site is divided",
    parts: [
      { name: "Products", text: "What the company distributes, grouped by category." },
      { name: "Brands", text: "The manufacturers it represents in Oman." },
      { name: "Company", text: "The story, the board of directors and a page about Oman itself." },
      { name: "News and gallery", text: "Updates and photos for partners who want proof." },
    ],
    images: [
      {
        src: "/images/work/ndc-oman-website.webp",
        alt: "NDC Oman homepage reading Efficient Nationwide Distribution Trusted by Bulk Buyers",
        title: "NDC Oman website homepage",
        width: 1400,
        height: 875,
      },
    ],
  },
  {
    slug: "shiftfield",
    name: "Shiftfield",
    kind: "Attendance and HR app",
    line: "My own product: check-in, leave, equipment and reports for a whole company.",
    title: "Shiftfield Case Study: Building an Attendance App in Next.js",
    description:
      "How Lalit Jakhar built Shiftfield, an attendance, leave and HR app with four roles, location check-in, reports and an Android app, in Next.js and Express.",
    heading: "Shiftfield: one app, four people who see it differently",
    role: "Designer and developer",
    period: "Dec 2026, live now",
    from: [2026, 12],
    stack: ["Next.js", "React", "TypeScript", "Express", "MongoDB", "Capacitor"],
    url: "https://shiftfield.vercel.app/",
    host: "shiftfield.vercel.app",
    intro:
      "Shiftfield is my own product. Employees check in, request leave and see who is in the office. HR and admins manage people, holidays, equipment and approvals. It runs in the browser and on Android.",
    sections: [
      {
        heading: "Four roles, one set of screens",
        text: [
          "An employee, a manager, HR and an administrator all open the same app. The role decides what each of them can see and do. A manager, for example, sees only their own team.",
          "The first screen is the same question for everyone: am I checked in? The clock and one large button answer it before anything else.",
        ],
      },
      {
        heading: "Checking in from the right place",
        text: [
          "Office staff check in at the office, and an admin sets the location and how close they must be. People who work from home check in from anywhere. Breaks are tracked separately, so they never count as work time.",
        ],
      },
      {
        heading: "Android without a second codebase",
        text: [
          "The Android app is a Capacitor shell that loads the live web app. Sign-in and location checks behave the same in both, and a fix on the web reaches phones without a new download.",
        ],
      },
      {
        heading: "Many companies, separate data",
        text: [
          "One installation serves many companies. Every query runs inside one company, so nobody can read or change another company’s records, even with a valid id.",
        ],
      },
    ],
    partsHeading: "What is in the app",
    parts: [
      { name: "Attendance", text: "Check-in, breaks, a calendar and a live board of who is in today." },
      { name: "Leave", text: "Balances first, then the request, then an approval with a record of who decided." },
      { name: "Assets", text: "Every company device, who holds it, and requests for repair or return." },
      { name: "Reports", text: "Attendance and leave figures with filters and CSV export." },
    ],
    images: [
      {
        src: "/images/work/shiftfield-dashboard.webp",
        alt: "Shiftfield dashboard with the shift clock, check-out button and hours worked",
        title: "Shiftfield dashboard",
        width: 1600,
        height: 730,
      },
      {
        src: "/images/work/shiftfield-leave-approvals.webp",
        alt: "Shiftfield leave approvals table with approve and reject buttons",
        title: "Shiftfield leave approvals",
        width: 1600,
        height: 730,
      },
      {
        src: "/images/work/shiftfield-reports.webp",
        alt: "Shiftfield reports with attendance rate, late arrivals and a daily chart",
        title: "Shiftfield reports",
        width: 1600,
        height: 728,
      },
    ],
  },
  {
    slug: "raftaar",
    name: "Raftaar",
    kind: "3D driving game for the browser",
    line: "My own game: five supercars and one open map of India, with nothing to install.",
    title: "Raftaar Case Study: A 3D Driving Game in Three.js",
    description:
      "How Lalit Jakhar built Raftaar, an open-world driving game set in India that runs in the browser: car physics, drifting, traffic and weather in Three.js.",
    heading: "Raftaar: an open road in India, inside a browser tab",
    role: "Designer and developer",
    period: "Dec 2026, live now",
    from: [2026, 12],
    stack: ["Three.js", "WebGL 2", "JavaScript", "Web Audio", "Vite"],
    url: "https://raftaar-car.vercel.app/",
    host: "raftaar-car.vercel.app",
    intro:
      "Raftaar is Hindi for speed. It is a driving game set in India: a coastal expressway, a mountain road, a city and farmland on one map. It opens from a link on a computer and plays with a keyboard or a gamepad.",
    sections: [
      {
        heading: "One key has to feel right",
        text: [
          "The game is built around the drift. Turn in, tap Space, stay on the throttle. If that does not feel good, nothing else matters.",
          "So each wheel has its own suspension and tyre grip, calculated 240 times a second. The handbrake breaks the rear tyres loose, steering sets the angle and the throttle holds it. Slides and near misses link into one score, and a crash loses whatever is not banked.",
        ],
      },
      {
        heading: "A map that is recognisably India",
        text: [
          "Traffic keeps left, and it includes auto-rickshaws, buses and painted trucks. Bougainvillea grows along the expressway, and the mountain road has black and yellow barriers.",
          "The roads are described as data and the land is shaped around them. The same data draws the minimap in the game and the road map on the website, so they cannot disagree.",
        ],
      },
      {
        heading: "Keeping it light enough for a link",
        text: [
          "The first visit downloads about 14 MB. The car bodies are generated from curves in code, and every sound, from engines to rain, is synthesised in the browser, so there are no car models or audio files to fetch.",
          "The game watches its own frame rate and adjusts the resolution to hold about 60 frames a second. Older graphics cards also have a low quality setting.",
        ],
      },
      {
        heading: "A website that explains the game",
        text: [
          "The front page shows the roads, cars, runs and controls before anyone presses Play. Every picture and clip on it was recorded in the game. Phones get a button that sends the link to a computer, because the game has no touch controls.",
        ],
      },
    ],
    partsHeading: "What is in the game",
    parts: [
      { name: "Roads", text: "A 17 km coastal loop, 6.6 km of mountain hairpins, a city grid and a village road." },
      { name: "Cars", text: "Five fictional cars, each with its own engine, weight and driven wheels." },
      { name: "Runs", text: "Seven, from free roam to drift challenges, time trials and a race through traffic." },
      { name: "Day and weather", text: "Morning fog to night, clear skies to rain, changing as you drive or set by hand." },
    ],
    images: [
      {
        src: "/images/work/raftaar-website.webp",
        alt: "Raftaar homepage with an orange supercar drifting on a mountain road and a Play now button",
        title: "Raftaar website homepage",
        width: 1400,
        height: 875,
      },
      {
        src: "/images/work/raftaar-gameplay.webp",
        alt: "Raftaar in play at 204 km/h on the expressway, with minimap, speed and a near miss score",
        title: "Raftaar gameplay on the Samudra Expressway",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/work/raftaar-drift.webp",
        alt: "Red supercar sliding through a hairpin with tyre smoke in Raftaar",
        title: "A drift on Meghdoot Ghat in Raftaar",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/work/raftaar-bridge-dusk.webp",
        alt: "Cable-stayed bridge over the sea at dusk with city lights in Raftaar",
        title: "The coastal bridge at dusk in Raftaar",
        width: 1600,
        height: 900,
      },
    ],
  },
];

export function casePath(study: CaseStudy): string {
  return `/work/${study.slug}`;
}
