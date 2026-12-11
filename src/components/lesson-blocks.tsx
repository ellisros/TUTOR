import { Diagram } from "./diagrams";
import type { Block } from "@/lib/content/types";
import type { Messages } from "@/lib/i18n/messages";

const CALLOUT = {
  tip: { style: "border-brand bg-brand-soft/60", label: (t: Messages) => t.learn.tip },
  exam: { style: "border-sun bg-sun-soft", label: (t: Messages) => t.learn.exam },
  warning: { style: "border-accent bg-accent-soft/70", label: (t: Messages) => t.learn.warning },
};

export function LessonBlocks({ blocks, t }: { blocks: Block[]; t: Messages }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-[1.75]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h":
            return (
              <h2 key={i} className="pt-6 text-2xl font-bold">
                {b.text}
              </h2>
            );
          case "p":
            return <p key={i}>{b.text}</p>;
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className={`space-y-2.5 pl-6 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-brand`}>
                {b.items.map((item, j) => {
                  // "Term: explanation" items get the term in bold.
                  const k = item.indexOf(": ");
                  return (
                    <li key={j} className="pl-1">
                      {k > 0 && k < 40 ? (
                        <>
                          <strong className="font-bold">{item.slice(0, k)}</strong>
                          {item.slice(k)}
                        </>
                      ) : (
                        item
                      )}
                    </li>
                  );
                })}
              </Tag>
            );
          }
          case "callout":
            return (
              <aside key={i} className={`rounded-2xl border-l-4 px-5 py-4 ${CALLOUT[b.tone].style}`}>
                <p className="eyebrow mb-1 text-ink">{CALLOUT[b.tone].label(t)}</p>
                <p>{b.text}</p>
              </aside>
            );
          case "equation":
            return (
              <p key={i} className="rounded-2xl bg-ink px-5 py-4 text-center font-display text-lg font-semibold text-white">
                {b.text}
              </p>
            );
          case "example":
            return (
              <section key={i} className="card overflow-hidden">
                <div className="border-b border-line bg-paper px-5 py-3">
                  <p className="eyebrow">{t.learn.example}</p>
                  <h3 className="font-sans text-lg font-bold tracking-normal">{b.title}</h3>
                </div>
                <ol className="space-y-2 px-5 py-4">
                  {b.steps.map((s, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-strong">
                        {j + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
                <p className="border-t border-dashed border-line bg-good-soft/50 px-5 py-3">
                  <strong>{t.learn.answer}: </strong>
                  {b.answer}
                </p>
              </section>
            );
          case "diagram":
            return <Diagram key={i} id={b.id} caption={b.caption} labels={b.labels} />;
          case "terms":
            return (
              <section key={i} className="pt-6">
                <h2 className="mb-4 text-2xl font-bold">{t.learn.keyTerms}</h2>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {b.items.map((term) => (
                    <div key={term.id} className="card p-4">
                      <dt className="font-bold text-brand-strong">{term.term}</dt>
                      <dd className="mt-1 text-[0.975rem] leading-relaxed text-ink-soft">{term.def}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
        }
      })}
    </div>
  );
}
