import type {
  LocalizedText,
  ProjectImage,
} from "@/features/projects/data/projects";

export interface VideoResource {
  label: LocalizedText;
  url: string;
}

export interface Video {
  /** Também é o slug da página: `/videos/<id>`. */
  id: string;
  /** O `v=` da URL do YouTube. Sem ele, a página mostra só a capa, sem player. */
  youtubeId?: string;
  title: LocalizedText;
  /** Uma frase: subtítulo da página e descrição de SEO. */
  summary: LocalizedText;
  /** Data de publicação (YYYY-MM-DD), para ordenar e aparecer no card. */
  publishedAt: string;
  /** Descrição do vídeo, um item por parágrafo, nos dois idiomas. */
  description: { pt: string[]; en: string[] };
  /** Links citados no vídeo ou relevantes para ele. */
  resources: VideoResource[];
  /** Transcrição completa, um item por parágrafo, nos dois idiomas. */
  transcript: { pt: string[]; en: string[] };
  /** Capa local (WebP em `public/media/videos/`): nada do YouTube carrega antes do clique. */
  cover?: ProjectImage;
}

/** Do mais recente para o mais antigo. */
export const videos: Video[] = [
  {
    // shortcut: vídeo provisório para montar as páginas, trocar pelo primeiro vídeo real.
    id: "video-provisorio",
    title: { pt: "Vídeo provisório", en: "Placeholder video" },
    summary: {
      pt: "Espaço reservado até o primeiro vídeo ser publicado.",
      en: "Placeholder until the first video is published.",
    },
    publishedAt: "2026-12-21",
    description: {
      pt: [
        "Este vídeo é provisório e serve só para montar a seção. Em breve, os vídeos do canal aparecem aqui.",
      ],
      en: [
        "This video is a placeholder used to build the section. The channel's videos will show up here soon.",
      ],
    },
    resources: [],
    transcript: {
      pt: [
        "Transcrição provisória. Aqui vai o texto completo do vídeo, dividido em parágrafos.",
      ],
      en: [
        "Placeholder transcript. The full text of the video goes here, split into paragraphs.",
      ],
    },
  },
];

export function getVideoBySlug(slug: string): Video | undefined {
  return videos.find((video) => video.id === slug);
}
