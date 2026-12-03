import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { METAS, ROTAS_SO_REDIRECIONAM } from "@/lib/metas";

/**
 * TÍTULO E DESCRIÇÃO DE TODA ROTA (03/12/2026)
 *
 * Por que existe: até 02/12, 6 de 7 rotas conferidas no ar entregavam a descrição
 * genérica do "Hub do Dragão" a quem não roda JavaScript (WhatsApp, Facebook, robôs),
 * porque só 6 rotas estavam cadastradas à mão no vite.config.ts. Este teste falha
 * quando uma rota nova entra no App.tsx sem texto em src/lib/metas.ts, e quando o
 * texto quebra as regras da casa.
 */
const app = fs.readFileSync(path.resolve(__dirname, "../App.tsx"), "utf8");
const rotasDoApp = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);
const paginas = fs.readdirSync(path.resolve(__dirname, "../pages"));

describe("metas por rota", () => {
  it("o App.tsx tem rotas (o leitor do teste não quebrou)", () => {
    expect(rotasDoApp.length).toBeGreaterThan(30);
  });

  it("toda rota do App.tsx tem texto em metas.ts", () => {
    const faltando = rotasDoApp.filter((r) => !ROTAS_SO_REDIRECIONAM.includes(r) && !METAS[r]);
    expect(faltando).toEqual([]);
  });

  it("metas.ts não tem rota que não existe mais", () => {
    const sobrando = Object.keys(METAS).filter((r) => !rotasDoApp.includes(r));
    expect(sobrando).toEqual([]);
  });

  it("toda página com <PageMeta> aponta para uma rota de metas.ts, e não traz texto próprio", () => {
    for (const f of paginas) {
      const s = fs.readFileSync(path.resolve(__dirname, "../pages", f), "utf8");
      for (const m of s.matchAll(/<PageMeta([^>]*)\/>/g)) {
        /* rota="/x" ou rota={cond ? "/x" : "/y"}: toda rota citada tem de existir */
        const attr = m[1].match(/rota=(\{[^}]*\}|"[^"]+")/)?.[1];
        expect(attr, f).toBeDefined();
        const rotas = [...attr!.matchAll(/"([^"]+)"/g)].map((r) => r[1]);
        expect(rotas.length, f).toBeGreaterThan(0);
        for (const rota of rotas) expect(METAS[rota], `${f} → ${rota}`).toBeDefined();
        expect(m[1], f).not.toMatch(/\b(title|description|image)=/);
      }
    }
  });

  for (const [rota, m] of Object.entries(METAS)) {
    it(`${rota}: segue as regras do texto`, () => {
      expect(m.title + m.description, "sem travessão").not.toMatch(/—/);
      expect(m.title).toMatch(/ \| (Comida de Dragão|Matilha do Dragão)$/);
      expect(m.description.length, m.description).toBeLessThanOrEqual(160);
      expect(m.description.length).toBeGreaterThan(30);
      if (m.image) expect(m.image, "WebP não aparece na prévia do WhatsApp").not.toMatch(/\.webp(\?|$)/);
      if (m.sitemap) expect(m.noindex, "no sitemap e fora do Google ao mesmo tempo").toBeFalsy();
    });
  }

  it("páginas que vão ao Google não repetem título", () => {
    const titulos = Object.values(METAS).filter((m) => !m.noindex).map((m) => m.title);
    const repetidos = titulos.filter((t, i) => titulos.indexOf(t) !== i);
    expect(repetidos).toEqual([]);
  });

  it("as variantes /g/ do Google Ads ficam fora do Google orgânico (têm cupom no link)", () => {
    for (const [rota, m] of Object.entries(METAS)) if (rota.startsWith("/g/")) expect(m.noindex, rota).toBe(true);
  });
});
