import { getRouteApi } from "@tanstack/react-router";
import type { ProjectTechnology } from "@/features/projects/data/projects";
import {
  validateProjectSearch,
  type ProjectLayout,
} from "@/features/projects/lib/projectSearch";
import { useIsHydrated } from "@/shared/hooks/useIsHydrated";

const routeApi = getRouteApi("/_site/projects/");

export interface ProjectView {
  /** Tecnologia filtrada; `undefined` = todas. */
  filter: ProjectTechnology | undefined;
  setFilter: (filter: ProjectTechnology | undefined) => void;
  layout: ProjectLayout;
  setLayout: (layout: ProjectLayout) => void;
}

/**
 * Filtro e exibição dos projetos, lidos e escritos na URL. Até hidratar vale o
 * padrão, igual ao HTML pré-renderizado (que não conhece a query).
 */
export function useProjectView(): ProjectView {
  // O router repassa valores inválidos da URL; revalidar volta ao padrão.
  const search = validateProjectSearch({ ...routeApi.useSearch() });
  const navigate = routeApi.useNavigate();
  const isHydrated = useIsHydrated();

  function update(change: { filter?: unknown; view?: unknown }) {
    void navigate({
      // A validação descarta os valores padrão, e a URL fica limpa.
      search: (current) => validateProjectSearch({ ...current, ...change }),
      resetScroll: false,
      // Trocar o filtro não é trocar de página: sem a transição de rota.
      viewTransition: false,
    });
  }

  return {
    filter: isHydrated ? search.filter : undefined,
    setFilter: (next) => {
      update({ filter: next });
    },
    layout: (isHydrated ? search.view : undefined) ?? "grid",
    setLayout: (next) => {
      update({ view: next });
    },
  };
}
