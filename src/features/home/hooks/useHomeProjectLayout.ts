import { getRouteApi } from "@tanstack/react-router";
import type { ProjectView } from "@/features/projects/hooks/useProjectView";
import { validateProjectLayoutSearch } from "@/features/projects/lib/projectSearch";
import { useIsHydrated } from "@/shared/hooks/useIsHydrated";

const routeApi = getRouteApi("/_site/");

/**
 * Exibição dos projetos em destaque, na URL da home: a escolha continua ao
 * abrir um projeto e voltar. Até hidratar vale a grade, como no HTML
 * pré-renderizado.
 */
export function useHomeProjectLayout(): Pick<
  ProjectView,
  "layout" | "setLayout"
> {
  const search = validateProjectLayoutSearch({ ...routeApi.useSearch() });
  const navigate = routeApi.useNavigate();
  const isHydrated = useIsHydrated();

  return {
    layout: (isHydrated ? search.view : undefined) ?? "grid",
    setLayout: (next) => {
      void navigate({
        search: validateProjectLayoutSearch({ view: next }),
        resetScroll: false,
        viewTransition: false,
      });
    },
  };
}
