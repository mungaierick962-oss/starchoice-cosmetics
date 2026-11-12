import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  link?: ReactNode;
  center?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  center,
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${center ? "mx-auto max-w-2xl text-center" : "flex flex-wrap items-end justify-between gap-4"}`}>
      <div className={center ? "" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900">{title}</h2>
        {description && <p className="mt-2 text-sm text-charcoal-500 leading-relaxed">{description}</p>}
      </div>
      {link && <div className={center ? "mt-4" : ""}>{link}</div>}
    </div>
  );
}
