import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

interface PolicySection {
  title: string;
  body: ReactNode;
  pending?: boolean;
}

interface PolicyLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySection[];
}

export function PolicyLayout({ eyebrow, title, intro, sections }: PolicyLayoutProps) {
  return (
    <div className="container-px mx-auto max-w-3xl py-12">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h1 className="font-serif text-4xl text-charcoal-900 sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-charcoal-500">{intro}</p>

      <div className="mt-10 border border-amber-200 bg-amber-50 p-4 text-xs text-amber-700">
        <p className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            The business's official policies have not been provided for this prototype. Sections
            marked “pending” must be completed and approved before launch. Contact us to confirm any
            policy before relying on it.
          </span>
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="font-serif text-xl text-charcoal-900">{s.title}</h2>
            <div className="mt-2 text-sm leading-relaxed text-charcoal-600">{s.body}</div>
            {s.pending && (
              <p className="mt-2 inline-block bg-ivory-100 px-2 py-1 text-[11px] uppercase tracking-wide2 text-charcoal-400">
                Pending — to be confirmed before launch
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
