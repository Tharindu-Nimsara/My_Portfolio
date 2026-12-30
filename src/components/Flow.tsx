import type { FlowStep } from "@/content/projects";

/** Shows how a system works step by step, including what happens when a step fails. */
export function Flow({ title, steps, level = 3 }: { title: string; steps: FlowStep[]; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "p";
  return (
    <figure className="cut on-deep bg-deep p-6 text-white sm:p-9">
      <figcaption>
        <Heading className="font-display text-2xl leading-tight font-bold sm:text-[1.75rem]">{title}</Heading>
      </figcaption>
      <ol className="mt-7">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pb-6 pl-9 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-5 bottom-[-0.4rem] left-[0.56rem] w-0.5 bg-[#4c6bd0]" />
            )}
            <span aria-hidden="true" className="absolute top-1.5 left-0 size-5 rotate-45 scale-75 bg-[#9db5ff]" />
            <p className="font-semibold">{step.title}</p>
            <p className="text-[#d5dffb]">{step.detail}</p>
            {step.fallback && (
              <p className="cut-sm mt-2.5 bg-padma px-4 py-2 leading-snug text-ink">{step.fallback}</p>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
