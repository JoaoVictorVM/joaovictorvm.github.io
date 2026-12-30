interface SectionHeadingProps {
  title: string;
  description: string;
}

/** Título de seção da home com uma linha de descrição abaixo. */
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div>
      <h2 className="type-primary text-text">{title}</h2>
      <p className="text-detail type-decoration">{description}</p>
    </div>
  );
}
