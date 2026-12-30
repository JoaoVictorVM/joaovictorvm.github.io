import { LayoutGrid, Menu } from "lucide-react";
import { iconButtonClassName } from "@/components/ui/iconButton";
import type { ProjectView } from "@/features/projects/hooks/useProjectView";
import { useI18n } from "@/shared/hooks/useI18n";
import { cn } from "@/shared/lib/cn";

const layoutOptions = [
  { layout: "list", Icon: Menu },
  { layout: "grid", Icon: LayoutGrid },
] as const;

interface ProjectLayoutToggleProps {
  view: Pick<ProjectView, "layout" | "setLayout">;
}

/** Alterna a exibição dos projetos entre lista e grade. */
export function ProjectLayoutToggle({ view }: ProjectLayoutToggleProps) {
  const t = useI18n().projects.layout;

  return (
    <div role="group" aria-label={t.label} className="flex gap-2">
      {layoutOptions.map(({ layout, Icon }) => (
        <button
          key={layout}
          type="button"
          aria-label={t[layout]}
          title={t[layout]}
          aria-pressed={view.layout === layout}
          onClick={() => {
            view.setLayout(layout);
          }}
          className={cn(
            iconButtonClassName,
            "text-detail hover:text-text aria-pressed:border-text aria-pressed:text-text",
          )}
        >
          <Icon size={16} aria-hidden />
        </button>
      ))}
    </div>
  );
}
