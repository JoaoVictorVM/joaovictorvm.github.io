import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/layout/Container";
import { NotFound } from "@/components/layout/NotFound";
import { PageColumn } from "@/components/layout/PageColumn";
import { PageHeader } from "@/components/layout/PageHeader";
import { VideoPlayer } from "@/features/videos/components/VideoPlayer";
import { VideoTabs } from "@/features/videos/components/VideoTabs";
import { getVideoBySlug } from "@/features/videos/data/videos";
import { pageTitle, siteConfig } from "@/shared/config/site";
import { pageHead } from "@/shared/lib/seo";
import { usePreference } from "@/shared/hooks/usePreference";
import { useI18n } from "@/shared/hooks/useI18n";
import { useReveal } from "@/shared/hooks/useReveal";
import { cn } from "@/shared/lib/cn";

export const Route = createFileRoute("/_site/videos/$slug")({
  head: ({ params }) => {
    const video = getVideoBySlug(params.slug);

    if (!video) {
      return pageHead({
        ...siteConfig.pages.notFound,
        path: `/videos/${params.slug}`,
      });
    }

    return pageHead({
      title: pageTitle(video.title.en),
      description: video.summary.pt,
      path: `/videos/${video.id}`,
    });
  },
  component: VideoPage,
});

function VideoPage() {
  const { slug } = Route.useParams();
  const t = useI18n().videos;
  const { language } = usePreference();
  const { ref, isVisible } = useReveal();
  const video = getVideoBySlug(slug);

  if (!video) {
    return <NotFound />;
  }

  return (
    <article className="py-16">
      <Container>
        <PageColumn backLabel={t.backToVideos} backTo="/videos">
          <PageHeader
            title={video.title[language]}
            subtitle={video.summary[language]}
          />
          <div
            ref={ref}
            className={cn(
              "content-reveal text-text flex flex-col gap-10 delay-300",
              isVisible && "visible",
            )}
          >
            <VideoPlayer video={video} />
            <VideoTabs video={video} />
          </div>
        </PageColumn>
      </Container>
    </article>
  );
}
