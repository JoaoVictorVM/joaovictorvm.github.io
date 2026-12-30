import { createFileRoute } from "@tanstack/react-router";
import { IntroSection } from "@/features/home/components/IntroSection";
import { HighlightsSection } from "@/features/home/components/HighlightsSection";
import { NowSection } from "@/features/home/components/NowSection";
import { ActivitySection } from "@/features/home/components/ActivitySection";
import { ConnectSection } from "@/features/home/components/ConnectSection";
import { HomeSectionMap } from "@/features/home/components/HomeSectionMap";
import { validateProjectLayoutSearch } from "@/features/projects/lib/projectSearch";
import { siteConfig } from "@/shared/config/site";
import { pageHead } from "@/shared/lib/seo";

export const Route = createFileRoute("/_site/")({
  validateSearch: validateProjectLayoutSearch,
  head: () => pageHead({ ...siteConfig.pages.home, path: "/" }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <IntroSection />
      <HighlightsSection />
      <NowSection />
      <ActivitySection />
      <ConnectSection />
      <HomeSectionMap />
    </>
  );
}
