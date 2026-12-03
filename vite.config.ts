import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

/* ── HTML POR ROTA, PARA AS META TAGS (28/09/2026; reescrito em 03/12/2026) ──────
   O robô de preview do WhatsApp/Facebook NÃO roda JavaScript: ele lê o HTML fixo.
   No build, cada rota de src/lib/metas.ts ganha dist/<rota>/index.html com o <head>
   certo (title, description, canonical, og:, twitter:, robots e dados estruturados),
   e o sitemap.xml sai da mesma lista. O app é o mesmo: só o <head> muda.
   O texto NÃO mora aqui: mora em src/lib/metas.ts.
   ⚠️ Depende de a hospedagem servir dist/<rota>/index.html antes do fallback da SPA
   (o Vercel serve: a /rango funciona assim desde 28/09). Conferir depois do Publish:
   curl na rota e ler o <title>. */
import { METAS, ORGANIZATION, WEBSITE, SITE, IMAGEM_PADRAO, urlAbsoluta } from "./src/lib/metas";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const INICIO = "<!-- METAS:INICIO";
const FIM = "<!-- METAS:FIM -->";

function blocoDeMetas(rota: string) {
  const m = METAS[rota];
  const url = rota === "/" ? `${SITE}/` : `${SITE}${rota}`;
  const img = urlAbsoluta(m.image ?? IMAGEM_PADRAO);
  const t = esc(m.title);
  const d = esc(m.description);
  const ld = (o: object) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
  return [
    `${INICIO} rota ${rota}: gerado de src/lib/metas.ts -->`,
    `<title data-rh="true">${t}</title>`,
    `<meta data-rh="true" name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    m.noindex ? `<meta name="robots" content="noindex,nofollow" />` : "",
    `<meta data-rh="true" property="og:type" content="website" />`,
    `<meta data-rh="true" property="og:site_name" content="Comida de Dragão" />`,
    `<meta data-rh="true" property="og:locale" content="pt_BR" />`,
    `<meta data-rh="true" property="og:title" content="${t}" />`,
    `<meta data-rh="true" property="og:description" content="${d}" />`,
    `<meta data-rh="true" property="og:image" content="${img}" />`,
    `<meta data-rh="true" property="og:url" content="${url}" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:site" content="@comidadedragao" />`,
    `<meta data-rh="true" name="twitter:title" content="${t}" />`,
    `<meta data-rh="true" name="twitter:description" content="${d}" />`,
    `<meta data-rh="true" name="twitter:image" content="${img}" />`,
    ld(ORGANIZATION),
    rota === "/" ? ld(WEBSITE) : "",
    FIM,
  ].filter(Boolean).join("\n    ");
}

const trocarBloco = (html: string, rota: string) => {
  const a = html.indexOf(INICIO);
  const b = html.indexOf(FIM);
  if (a < 0 || b < 0) throw new Error("index.html sem os marcadores METAS:INICIO/METAS:FIM");
  return html.slice(0, a) + blocoDeMetas(rota) + html.slice(b + FIM.length);
};

function htmlPorRota() {
  return {
    name: "html-por-rota",
    /* home (e modo de desenvolvimento): o <head> da "/" */
    transformIndexHtml: (html: string) => trocarBloco(html, "/"),
    closeBundle() {
      const base = path.resolve(__dirname, "dist/index.html");
      if (!fs.existsSync(base)) return;
      const html = fs.readFileSync(base, "utf8");
      for (const [rota, m] of Object.entries(METAS)) {
        if (rota === "/" || rota === "*" || m.semHtmlFixo) continue;
        const dir = path.resolve(__dirname, `dist${rota}`);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), trocarBloco(html, rota));
      }
      /* 404: o fallback da SPA serve dist/index.html (a home), mas com noindex
         nada muda para o Google, que só vê 404 pelo que a página diz. Fica como está. */
      const urls = Object.entries(METAS)
        .filter(([, m]) => m.sitemap && !m.noindex)
        .map(([rota]) => `  <url><loc>${rota === "/" ? `${SITE}/` : `${SITE}${rota}`}</loc></url>`);
      fs.writeFileSync(
        path.resolve(__dirname, "dist/sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<!-- gerado no build a partir de src/lib/metas.ts (sitemap: true) -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), htmlPorRota()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
