import { VideoCard } from "@/features/videos/components/VideoCard";
import type { Video } from "@/features/videos/data/videos";

interface VideoGridProps {
  videos: readonly Video[];
}

export function VideoGrid({ videos }: VideoGridProps) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {videos.map((video) => (
        <li key={video.id}>
          <VideoCard video={video} />
        </li>
      ))}
    </ul>
  );
}
