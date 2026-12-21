import { useState } from "react";
import { Play } from "lucide-react";
import { VideoCover } from "@/features/videos/components/VideoCover";
import type { Video } from "@/features/videos/data/videos";
import { usePreference } from "@/shared/hooks/usePreference";
import { useI18n } from "@/shared/hooks/useI18n";

interface VideoPlayerProps {
  video: Video;
}

/**
 * Player do YouTube que só carrega no clique: antes disso é só a capa local,
 * sem nenhuma requisição ao YouTube. Usa o domínio `youtube-nocookie`.
 */
export function VideoPlayer({ video }: VideoPlayerProps) {
  const { language } = usePreference();
  const t = useI18n().videos;
  const [isLoaded, setIsLoaded] = useState(false);
  const title = video.title[language];
  const { youtubeId } = video;
  const frameClassName =
    "border-line relative aspect-video w-full overflow-hidden rounded-lg border";

  // Vídeo ainda não publicado: só a capa, sem nada para tocar.
  if (!youtubeId) {
    return <VideoCover video={video} isPriority className={frameClassName} />;
  }

  return (
    <div className={frameClassName}>
      {isLoaded ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          // O YouTube recusa o embed (erro 153) sem a origem no Referer.
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setIsLoaded(true);
          }}
          aria-label={`${t.playLabel}: ${title}`}
          className="group focus-visible:outline-text absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-solid"
        >
          <VideoCover video={video} isPriority className="h-full" />
          <span
            aria-hidden
            className="bg-bg text-text border-line group-hover:border-text absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors"
          >
            <Play size={20} />
          </span>
        </button>
      )}
    </div>
  );
}
