import { Link } from "@tanstack/react-router";
import { VideoCover } from "@/features/videos/components/VideoCover";
import type { Video } from "@/features/videos/data/videos";
import { usePreference } from "@/shared/hooks/usePreference";
import { formatDate } from "@/shared/lib/date";

interface VideoCardProps {
  video: Video;
}

/**
 * Card de um vídeo, no estilo do card de projeto: capa, título, data e resumo.
 * O título é o link para a página do vídeo, e a camada dele (`after:`) cobre
 * o card inteiro. A camada `project-card-fill` repete o texto no hover/foco.
 */
export function VideoCard({ video }: VideoCardProps) {
  const { language } = usePreference();
  const title = video.title[language];
  const date = formatDate(video.publishedAt, language);

  return (
    <article className="project-card group relative isolate -m-3 flex flex-col gap-4 rounded-2xl p-3">
      <VideoCover
        video={video}
        className="border-line group-hover:border-text group-focus-within:border-text pointer-events-none relative z-30 rounded-2xl border transition-colors"
      />

      <div
        aria-hidden
        className="project-card-fill absolute inset-0 z-20 flex flex-col gap-4 rounded-2xl p-3"
      >
        <div className="aspect-video w-full shrink-0" />
        <div className="flex flex-col gap-1">
          <span className="type-primary text-text">{title}</span>
          <p className="text-detail type-decoration">
            {video.summary[language]}
          </p>
          <span className="text-detail type-decoration">{date}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="type-primary text-text">
          <Link
            to="/videos/$slug"
            params={{ slug: video.id }}
            className="focus-visible:after:outline-text after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-solid"
          >
            {title}
          </Link>
        </h2>
        <p className="text-detail type-decoration">{video.summary[language]}</p>
        <time
          dateTime={video.publishedAt}
          className="text-detail type-decoration"
        >
          {date}
        </time>
      </div>
    </article>
  );
}
