import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// STATIC=1 gera o site como arquivos HTML prontos (pasta .output/public), para hospedagens
// sem Node.js, como a HostGator. Sem STATIC, continua o servidor Node (bun run start).
const isStatic = process.env["STATIC"] === "1";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      server: { entry: "server" },
      // Páginas ocultas (nenhum link do site aponta para elas): o crawler não as acha sozinho.
      ...(isStatic ? { pages: [{ path: "/floori" }, { path: "/sports" }, { path: "/sports-editor" }, { path: "/projetos-editor" }], prerender: {
              enabled: true,
              crawlLinks: true,
              failOnError: true,
              // Só páginas: sem ?filtros (mesmo HTML da página), âncoras, mídia ou arquivos para baixar
              // (o rastreador regravaria o PDF como texto e corromperia o arquivo).
              filter: ({ path }: { path: string }) => !/[?#]/.test(path) && !path.startsWith("/media/") && !/\.(pdf|zip|docx?)$/i.test(path),
            },
            // Página "casca" (/_shell.html), sem conteúdo de rota: o .htaccess a serve nas
            // propostas (/p/...), que carregam os próprios dados no navegador.
            spa: { enabled: true, maskPath: "/p/_shell" },
          } : {}),
    }),
    nitro({ preset: "node-server" }),
    react(),
    tailwindcss(),
  ],
  server: { port: 3000 },
});
