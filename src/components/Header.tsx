import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="no-print z-30 bg-mist sm:sticky sm:top-0">
      <a
        href="#main"
        className="btn btn-primary absolute left-4 top-2 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 sm:px-8">
        <Link href="/" className="py-2 font-display text-xl font-bold">
          {site.shortName}
        </Link>
        <a href={site.cv} download className="btn btn-quiet min-h-11 px-4 py-1 sm:order-last">
          Download CV
        </a>
        <nav aria-label="Main" className="w-full sm:ml-auto sm:w-auto">
          <ul className="-mx-1.5 flex justify-between sm:mx-0 sm:gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-1.5 py-2.5 text-base font-medium text-ink sm:px-2 sm:text-[1.0625rem] underline-offset-4 hover:text-sapphire hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
