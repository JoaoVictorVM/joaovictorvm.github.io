import {
  projectTechnologies,
  type ProjectTechnology,
} from "@/features/projects/data/projects";

export type ProjectLayout = "grid" | "list";

/** Exibição dos projetos na URL (`?view=list`); a grade é o padrão. */
export interface ProjectLayoutSearch {
  view?: Exclude<ProjectLayout, "grid">;
}

/**
 * Filtro e exibição da página de projetos, guardados na URL
 * (`?filter=go&view=list`). O padrão (todos, em grade) não aparece na URL.
 */
export interface ProjectSearch extends ProjectLayoutSearch {
  /** Tecnologia dos projetos exibidos. */
  filter?: ProjectTechnology;
}

function isProjectTechnology(value: unknown): value is ProjectTechnology {
  return projectTechnologies.some((technology) => technology === value);
}

export function validateProjectLayoutSearch(
  search: Record<string, unknown>,
): ProjectLayoutSearch {
  return search.view === "list" ? { view: search.view } : {};
}

/** Aceita só valores conhecidos; o resto da URL é ignorado. */
export function validateProjectSearch(
  search: Record<string, unknown>,
): ProjectSearch {
  return {
    ...(isProjectTechnology(search.filter) && { filter: search.filter }),
    ...validateProjectLayoutSearch(search),
  };
}
