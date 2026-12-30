import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/shared/hooks/useI18n";
import { cn } from "@/shared/lib/cn";

interface EducationBlockProps {
  isVisible: boolean;
}

export function EducationBlock({ isVisible }: EducationBlockProps) {
  const { home } = useI18n();
  const { education } = home;

  return (
    <div
      id="formacao"
      className={cn(
        "text-appear flex scroll-mt-24 flex-col gap-6 delay-200",
        isVisible && "visible",
      )}
    >
      <SectionHeading
        title={education.title}
        description={education.description}
      />

      <div className="space-y-3">
        {education.items.map((item) => (
          <article key={item.course}>
            <h3 className="type-primary text-text">
              {item.course}{" "}
              <span className="text-detail type-decoration">
                · {item.institution} · {item.period}
              </span>
            </h3>
          </article>
        ))}
      </div>
    </div>
  );
}
