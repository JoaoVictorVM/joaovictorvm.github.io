import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description: string;
  /** Controle alinhado à direita do título (ex.: lista ou grade). */
  action?: ReactNode;
}

/** Título de seção da home com uma linha de descrição abaixo. */
export function SectionHeading({
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="type-primary text-text">{title}</h2>
        <p className="text-detail type-decoration">{description}</p>
      </div>
      {action}
    </div>
  );
}
