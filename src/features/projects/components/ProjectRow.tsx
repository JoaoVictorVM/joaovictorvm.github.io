import { Link } from "@tanstack/react-router";
import {
  ProjectLinkIcons,
  ProjectLinks,
} from "@/features/projects/components/ProjectLinks";
import type { Project } from "@/features/projects/data/projects";
import { usePreference } from "@/shared/hooks/usePreference";
import { asset } from "@/shared/lib/asset";

interface ProjectRowProps {
  project: Project;
}

/**
 * Linha de um projeto na lista: ícone, nome, descrição curta e links. Como no
 * card, a linha inteira leva à página do projeto (camada `after:` do nome) e o
 * hover inverte o fundo; o ícone fica acima do preenchimento.
 */
export function ProjectRow({ project }: ProjectRowProps) {
  const { language } = usePreference();
  const title = project.title[language];

  return (
    <article className="project-card relative isolate -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4">
      {project.icon ? (
        // Decorativo: o nome do projeto vem logo ao lado.
        <img
          src={asset(project.icon)}
          alt=""
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
          className="border-line pointer-events-none relative z-30 size-11 shrink-0 rounded-lg border object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="border-line bg-bg text-detail type-primary pointer-events-none relative z-30 flex size-11 shrink-0 items-center justify-center rounded-lg border"
        >
          {title.charAt(0)}
        </span>
      )}
      <div
        aria-hidden
        className="project-card-fill absolute inset-0 z-20 flex items-center gap-4 rounded-2xl px-3 py-4"
      >
        <span className="size-11 shrink-0" />
        <div className="min-w-0 flex-1">
          <span className="type-primary text-text block">{title}</span>
          <p className="text-detail type-decoration">
            {project.summary[language]}
          </p>
        </div>
        <ProjectLinkIcons project={project} />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="type-primary text-text">
          <Link
            to="/projects/$slug"
            params={{ slug: project.id }}
            className="focus-visible:after:outline-text after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-solid"
          >
            {title}
          </Link>
        </h2>
        <p className="text-detail type-decoration">
          {project.summary[language]}
        </p>
      </div>
      <ProjectLinks project={project} />
    </article>
  );
}
