import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flow } from "@/components/Flow";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: `${project.name} | ${site.shortName}`,
      description: project.description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    codeRepository: project.code,
    programmingLanguage: project.stack,
    url: `${site.url}/projects/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pt-6 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
          <Link href="/#projects" className="link inline-block py-2">All projects</Link>
          <h1 className="mt-6 text-5xl sm:text-6xl">{project.name}</h1>
          <p className="mt-5 max-w-3xl text-xl sm:text-2xl sm:leading-snug">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && (
              <a href={project.live.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{project.live.label}</a>
            )}
            <a href={project.code} target="_blank" rel="noopener noreferrer" className={`btn ${project.live ? "btn-quiet" : "btn-primary"}`}>
              Read the code
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div className="min-w-0 space-y-16">
          {project.image && (
            <div className="cut overflow-hidden border border-line bg-mist">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                sizes="(min-width: 1024px) 740px, 100vw"
                preload
                className="h-auto w-full"
              />
            </div>
          )}
          <section>
            <h2 className="text-3xl sm:text-4xl">The problem</h2>
            <div className="mt-5 max-w-2xl space-y-4 text-lg">
              {project.problem.map((text) => <p key={text}>{text}</p>)}
            </div>
          </section>

          <Flow title={project.flowTitle} steps={project.flow} level={2} />

          <section>
            <h2 className="text-3xl sm:text-4xl">Decisions I made</h2>
            <div className="mt-7 max-w-2xl space-y-7">
              {project.decisions.map((d) => (
                <div key={d.title}>
                  <h3 className="font-sans text-xl leading-snug font-semibold">{d.title}</h3>
                  <p className="mt-1.5 text-lg text-slate">{d.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl sm:text-4xl">What I would do next</h2>
            <ul className="mt-6 max-w-2xl space-y-3 text-lg">
              {project.next.map((n) => (
                <li key={n} className="relative pl-7">
                  <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2.5 rotate-45 bg-sapphire" />
                  {n}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="order-first lg:order-last">
          <dl className="grid gap-6 sm:grid-cols-3 lg:sticky lg:top-28 lg:grid-cols-1">
            <div>
              <dt className="font-display text-xl font-bold">My part</dt>
              <dd className="mt-1 text-slate">{project.role}</dd>
            </div>
            <div>
              <dt className="font-display text-xl font-bold">When</dt>
              <dd className="mt-1 text-slate">{project.when}</dd>
            </div>
            <div>
              <dt className="font-display text-xl font-bold">Built with</dt>
              <dd className="mt-1 text-slate">{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <nav aria-label="Next project" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <p className="text-slate">Next project</p>
          <Link href={`/projects/${nextProject.slug}`} className="font-display text-3xl font-bold text-sapphire underline decoration-1 underline-offset-8 hover:decoration-2">
            {nextProject.name}
          </Link>
        </div>
      </nav>
    </article>
  );
}
