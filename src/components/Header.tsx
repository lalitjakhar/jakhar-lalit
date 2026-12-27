import Link from "next/link";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap top__in">
        <Link href="/" className="top__name">
          Lalit Jakhar
        </Link>
        <nav aria-label="Main">
          <ul>
            <li>
              <Link href="/#portfolio">Case studies</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
