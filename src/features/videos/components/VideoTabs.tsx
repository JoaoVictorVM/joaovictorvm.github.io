import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight } from "lucide-react";
import { inlineLinkClass } from "@/components/ui/inlineLink";
import type { Video } from "@/features/videos/data/videos";
import { usePreference } from "@/shared/hooks/usePreference";
import { useI18n } from "@/shared/hooks/useI18n";
import { cn } from "@/shared/lib/cn";

interface VideoTabsProps {
  video: Video;
}

const focusClassName =
  "focus-visible:outline-text rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid";

/** Abaixo do player: descrição, links do vídeo (Recursos) ou transcrição, no idioma da interface. */
export function VideoTabs({ video }: VideoTabsProps) {
  const { language } = usePreference();
  const t = useI18n().videos;
  const tabs = [
    { value: "description", label: t.description },
    { value: "resources", label: t.resources },
    { value: "transcript", label: t.transcript },
  ];

  return (
    <Tabs.Root defaultValue="description" className="flex flex-col gap-6">
      <Tabs.List className="grid grid-cols-3 gap-1">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(
              "text-detail hover:text-text data-[state=active]:text-text data-[state=active]:border-text type-decoration focus-visible:outline-text cursor-pointer rounded-full border border-transparent px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid",
            )}
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      <Tabs.Content
        value="description"
        className={cn("type-primary flex flex-col gap-4", focusClassName)}
      >
        {video.description[language].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Tabs.Content>

      <Tabs.Content value="resources" className={focusClassName}>
        {video.resources.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {video.resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className={inlineLinkClass}
                >
                  <span>{resource.label[language]}</span>
                  <ArrowUpRight size={14} aria-hidden className="text-detail" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-detail type-decoration">{t.noResources}</p>
        )}
      </Tabs.Content>

      <Tabs.Content
        value="transcript"
        className={cn("type-primary flex flex-col gap-4", focusClassName)}
      >
        {video.transcript[language].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Tabs.Content>
    </Tabs.Root>
  );
}
