import Image from "next/image";
import Link from "next/link";
import { Flow } from "@/components/Flow";
import { Portrait } from "@/components/Portrait";
import { certificates, education, roles, skills } from "@/content/profile";
import { moreProjects, projects } from "@/content/projects";
import { site } from "@/content/site";
import eventPhoto from "../../public/images/road-to-legacy.webp";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    alternateName: [site.shortName, "Tharindu Waidyathilake"],
    url: site.url,
    image: `${site.url}/images/tharindu.webp`,
    jobTitle: "Computer Science undergraduate and full-stack developer",
    description: site.description,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressCountry: "LK" },
    affiliation: { "@type": "CollegeOrUniversity", name: "University of Sri Jayewardenepura" },
    knowsAbout: skills.flatMap((s) => s.items),
    sameAs: [site.linkedin, site.github],
  },
};

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className={`${wrap} grid items-center gap-12 pt-8 pb-20 sm:pt-12 md:grid-cols-[1.35fr_1fr] md:pb-28`}>
        <div>
          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
            <span className="block">I&rsquo;m Tharindu.</span> I build web and mobile apps end to end.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate sm:text-xl">
            I study Computer Science at the University of Sri Jayewardenepura, and I&rsquo;m looking for a{" "}
            <strong className="font-semibold text-ink">software engineering internship</strong> in Sri Lanka.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary w-full sm:w-auto md:w-full lg:w-auto">See my projects</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1 sm:flex-none md:flex-1 lg:flex-none">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1 sm:flex-none md:flex-1 lg:flex-none">GitHub</a>
          </div>
        </div>
        <Portrait />
      </section>

      <section id="projects" className="bg-paper py-20 sm:py-28">
        <div className={wrap}>
          <h2 className="text-4xl sm:text-5xl">Projects</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate">
            Four projects I can walk you through in detail, including what breaks and what I would do next.
          </p>

          <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
            {projects.map((p) => (
              <article key={p.slug} className="grid items-start gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
                <div>
                  <h3 className="text-3xl sm:text-4xl">
                    <Link href={`/projects/${p.slug}`} className="hover:text-sapphire">{p.name}</Link>
                  </h3>
                  <p className="mt-3 text-lg">{p.summary}</p>
                  <ul className="mt-5 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="relative pl-6">
                        <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2.5 rotate-45 bg-sapphire" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-base text-slate">{p.stack.join(", ")}</p>
                  <p className="mt-2 text-base text-slate">{p.role}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={`/projects/${p.slug}`} className="btn btn-primary">
                      How it works<span className="sr-only">: {p.name}</span>
                    </Link>
                    {p.live && (
                      <a href={p.live.url} target="_blank" rel="noopener noreferrer" className="link py-2">{p.live.label}</a>
                    )}
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="link py-2">
                      Code<span className="sr-only"> for {p.name}</span>
                    </a>
                  </div>
                </div>
                {p.image ? (
                  <div className="cut overflow-hidden border border-line bg-mist">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                ) : (
                  <Flow title={p.flowTitle} steps={p.flow} />
                )}
              </article>
            ))}
          </div>

          <h3 className="mt-24 text-3xl">More projects</h3>
          <ul className="mt-6 border-t border-line">
            {moreProjects.map((p) => (
              <li key={p.name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[13rem_1fr_auto] md:items-baseline">
                <p className="text-lg font-semibold">{p.name}</p>
                <div>
                  <p>{p.detail}</p>
                  <p className="text-base text-slate">{p.stack}</p>
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link justify-self-start py-2">
                  {p.label}<span className="sr-only"> for {p.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a href={`${site.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
              See all repositories on GitHub
            </a>
          </p>
        </div>
      </section>

      <section id="skills" className={`${wrap} py-20 sm:py-28`}>
        <h2 className="text-4xl sm:text-5xl">Skills</h2>
        <dl className="mt-10 grid gap-x-14 gap-y-8 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-display text-xl font-bold">{s.group}</dt>
              <dd className="mt-1 text-lg text-slate">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="bg-paper py-20 sm:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20`}>
          <div>
            <h2 className="text-4xl sm:text-5xl">Experience</h2>
            <p className="mt-4 max-w-2xl text-lg text-slate">
              Outside class I run design, content and web work for student and professional bodies.
            </p>
            <ol className="mt-10 space-y-8">
              {roles.map((r) => (
                <li key={r.title}>
                  <h3 className="font-sans text-xl leading-snug font-semibold">{r.title}</h3>
                  <p className="text-base text-slate">{r.org}</p>
                  <p className="text-base text-slate">{r.dates}</p>
                  <p className="mt-1.5 max-w-xl">{r.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-12">
            <figure>
              <Image
                src={eventPhoto}
                alt="Tharindu standing with arms crossed in front of the Road to Legacy 2.0 event banner"
                sizes="(min-width: 1024px) 380px, 100vw"
                className="cut aspect-[4/5] w-full max-w-md object-cover object-[60%_30%]"
              />
              <figcaption className="mt-3 text-base text-slate">
                At Road to Legacy 2.0, where I led the design and content team.
              </figcaption>
            </figure>
            <div>
              <h2 className="text-3xl">Education</h2>
              <ul className="mt-5 space-y-5">
                {education.map((e) => (
                  <li key={e.title}>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-base text-slate">{e.org}</p>
                    <p className="text-base text-slate">{e.dates}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl">Certificates</h2>
              <ul className="mt-5 space-y-4">
                {certificates.map((c) => (
                  <li key={c.title}>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="link inline-block py-0.5">{c.title}</a>
                    <p className="text-base text-slate">{c.issuer}, {c.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
