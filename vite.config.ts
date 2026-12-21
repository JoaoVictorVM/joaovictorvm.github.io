import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./src/features/projects/data/projects";
import { videos } from "./src/features/videos/data/videos";

export default defineConfig({
  base: "/",
  server: {
    port: Number(process.env.PORT) || 3000,
  },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Pré-renderiza a rota catch-all como 404.html, servido pelo host em
      // qualquer URL inexistente. O router faz o estado desidratado casar com
      // essas URLs para evitar erro de hidratação (ver `src/router.tsx`).
      pages: [
        {
          path: "/__not-found",
          prerender: { enabled: true, outputPath: "404.html" },
          sitemap: { exclude: true },
        },
        // Declaradas a partir dos dados: os links para elas podem não estar no
        // HTML inicial (ex.: dentro de um acordeão fechado), e aí o crawler não
        // as encontraria.
        ...projects.map((project) => ({
          path: `/projects/${project.id}`,
          prerender: { enabled: true },
        })),
        ...videos.map((video) => ({
          path: `/videos/${video.id}`,
          prerender: { enabled: true },
        })),
      ],
      prerender: {
        enabled: true,
        crawlLinks: true,
        filter: ({ path }) => !path.startsWith("/pdf/"),
      },
    }),
    viteReact(),
  ],
});
