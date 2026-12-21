import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/layout/Container";
import { PageColumn } from "@/components/layout/PageColumn";
import { PageHeader } from "@/components/layout/PageHeader";
import { VideoGrid } from "@/features/videos/components/VideoGrid";
import { videos as allVideos } from "@/features/videos/data/videos";
import { siteConfig } from "@/shared/config/site";
import { pageHead } from "@/shared/lib/seo";
import { useI18n } from "@/shared/hooks/useI18n";
import { useReveal } from "@/shared/hooks/useReveal";
import { cn } from "@/shared/lib/cn";

export const Route = createFileRoute("/_site/videos/")({
  head: () => pageHead({ ...siteConfig.pages.videos, path: "/videos" }),
  component: VideosPage,
});

function VideosPage() {
  const { videos, common } = useI18n();
  const { ref, isVisible } = useReveal();

  return (
    <section className="py-16">
      <Container>
        <PageColumn backLabel={common.backToIndex}>
          <PageHeader title={videos.title} subtitle={videos.subtitle} />
          <div
            ref={ref}
            className={cn("content-reveal delay-300", isVisible && "visible")}
          >
            <VideoGrid videos={allVideos} />
          </div>
        </PageColumn>
      </Container>
    </section>
  );
}
