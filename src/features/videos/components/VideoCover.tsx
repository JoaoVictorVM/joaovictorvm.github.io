import type { Video } from "@/features/videos/data/videos";
import { usePreference } from "@/shared/hooks/usePreference";
import { asset } from "@/shared/lib/asset";
import { cn } from "@/shared/lib/cn";

interface VideoCoverProps {
  video: Video;
  isPriority?: boolean;
  className?: string;
}

/** Capa 16:9 do vídeo; sem capa, o título num quadro (como os projetos). */
export function VideoCover({
  video,
  isPriority = false,
  className,
}: VideoCoverProps) {
  const { language } = usePreference();
  const { cover } = video;

  return (
    <div className={cn("aspect-video w-full overflow-hidden", className)}>
      {cover ? (
        <img
          src={asset(cover.src)}
          alt={cover.alt[language]}
          width={cover.width}
          height={cover.height}
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "auto"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="text-detail flex h-full items-center justify-center p-4 text-center text-sm"
        >
          {video.title[language]}
        </div>
      )}
    </div>
  );
}
