import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { iconButtonClassName } from "@/components/ui/iconButton";
import {
  getProjectLink,
  type Project,
} from "@/features/projects/data/projects";
import { usePreference } from "@/shared/hooks/usePreference";
import { useI18n } from "@/shared/hooks/useI18n";

interface ProjectIconLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

function ProjectIconLink({ href, label, children }: ProjectIconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={iconButtonClassName}
    >
      {children}
    </a>
  );
}

interface ProjectLinksProps {
  project: Project;
}

/**
 * Botões do repositório e, se houver, do projeto no ar. Ficam acima da camada
 * do link que cobre o card ou a linha.
 */
export function ProjectLinks({ project }: ProjectLinksProps) {
  const { language } = usePreference();
  const t = useI18n().projects;
  const title = project.title[language];
  const repository = getProjectLink(project, "repository");
  const live = getProjectLink(project, "live");

  return (
    <div className="relative z-10 flex shrink-0 items-center gap-2">
      {repository && (
        <ProjectIconLink
          href={repository.url}
          label={`${title} ${t.repositoryLabel}`}
        >
          <GithubIcon aria-hidden className="size-4" />
        </ProjectIconLink>
      )}
      {live && (
        <ProjectIconLink href={live.url} label={`${t.liveLabel} ${title}`}>
          <ArrowUpRight size={16} aria-hidden />
        </ProjectIconLink>
      )}
    </div>
  );
}

/** Os mesmos botões sem link, para a camada decorativa do hover. */
export function ProjectLinkIcons({ project }: ProjectLinksProps) {
  const repository = getProjectLink(project, "repository");
  const live = getProjectLink(project, "live");

  return (
    <div className="flex shrink-0 items-center gap-2">
      {repository && (
        <span className={iconButtonClassName}>
          <GithubIcon className="size-4" />
        </span>
      )}
      {live && (
        <span className={iconButtonClassName}>
          <ArrowUpRight size={16} />
        </span>
      )}
    </div>
  );
}
