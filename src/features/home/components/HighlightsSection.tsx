import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { inlineLinkClass } from "@/components/ui/inlineLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WritingHighlights } from "@/features/blog/components/WritingHighlights";
import { CertificateHighlights } from "@/features/certificates/components/CertificateHighlights";
import {
  certificates,
  getFeaturedCertificates,
} from "@/features/certificates/data/certificates";
import { EducationBlock } from "@/features/home/components/EducationBlock";
import { useHomeProjectLayout } from "@/features/home/hooks/useHomeProjectLayout";
import { ProjectGrid } from "@/features/projects/components/ProjectGrid";
import { ProjectLayoutToggle } from "@/features/projects/components/ProjectLayoutToggle";
import { projects } from "@/features/projects/data/projects";
import {
  validateProjectLayoutSearch,
  type ProjectLayoutSearch,
} from "@/features/projects/lib/projectSearch";
import { VideoGrid } from "@/features/videos/components/VideoGrid";
import { videos } from "@/features/videos/data/videos";
import { useI18n } from "@/shared/hooks/useI18n";
import { useReveal } from "@/shared/hooks/useReveal";
import { cn } from "@/shared/lib/cn";

const featuredProjects = projects.filter((project) =>
  ["jotta", "lastro", "comporta", "gazua"].includes(project.id),
);
const featuredVideos = videos.slice(0, 4);

interface HighlightsColumnProps {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  /** Quantos itens ficaram fora da home; some quando não sobra nenhum. */
  countLabel?: string;
  ctaTo: "/certificates" | "/projects" | "/videos";
  /** Estado levado para a página do link (ex.: projetos em lista). */
  ctaSearch?: ProjectLayoutSearch;
  /** Controle ao lado do título. */
  action?: ReactNode;
  isVisible: boolean;
  children: ReactNode;
}

function HighlightsColumn({
  id,
  title,
  description,
  ctaLabel,
  countLabel,
  ctaTo,
  ctaSearch,
  action,
  isVisible,
  children,
}: HighlightsColumnProps) {
  return (
    <div
      id={id}
      className={cn(
        "text-appear flex scroll-mt-24 flex-col gap-6 delay-250",
        isVisible && "visible",
      )}
    >
      <SectionHeading title={title} description={description} action={action} />

      {children}

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Link to={ctaTo} search={ctaSearch} className={inlineLinkClass}>
          <span>{ctaLabel}</span>
          <ArrowUpRight size={14} aria-hidden className="text-detail" />
        </Link>
        {countLabel && (
          <span className="text-detail type-decoration">{countLabel}</span>
        )}
      </div>
    </div>
  );
}

export function HighlightsSection() {
  const {
    home,
    projects: projectsPage,
    certificates: certificatesPage,
    videos: videosPage,
  } = useI18n();
  const { highlights } = home;
  const projectView = useHomeProjectLayout();
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={cn("section-fade pt-16", isVisible && "visible")}
    >
      <Container className="flex flex-col gap-12">
        <EducationBlock isVisible={isVisible} />

        <HighlightsColumn
          id="projetos"
          title={highlights.projectsTitle}
          description={projectsPage.subtitle}
          ctaLabel={highlights.projectsCta}
          countLabel={highlights.projectsCount(
            projects.length - featuredProjects.length,
          )}
          ctaTo="/projects"
          ctaSearch={validateProjectLayoutSearch({ view: projectView.layout })}
          action={<ProjectLayoutToggle view={projectView} />}
          isVisible={isVisible}
        >
          <ProjectGrid
            projects={featuredProjects}
            layout={projectView.layout}
            showAllProjectsLink={false}
          />
        </HighlightsColumn>

        <HighlightsColumn
          id="certificados"
          title={highlights.certificatesTitle}
          description={certificatesPage.subtitle}
          ctaLabel={highlights.certificatesCta}
          countLabel={highlights.certificatesCount(
            certificates.length - getFeaturedCertificates().length,
          )}
          ctaTo="/certificates"
          isVisible={isVisible}
        >
          <CertificateHighlights />
        </HighlightsColumn>

        <HighlightsColumn
          id="videos"
          title={highlights.videosTitle}
          description={videosPage.subtitle}
          ctaLabel={highlights.videosCta}
          countLabel={
            videos.length > featuredVideos.length
              ? highlights.videosCount(videos.length - featuredVideos.length)
              : undefined
          }
          ctaTo="/videos"
          isVisible={isVisible}
        >
          <VideoGrid videos={featuredVideos} />
        </HighlightsColumn>

        <WritingHighlights isVisible={isVisible} />
      </Container>
    </section>
  );
}
