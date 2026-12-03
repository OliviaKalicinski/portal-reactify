import { describe, it, expect, beforeEach, vi } from "vitest";
import { render } from "@testing-library/react";
import { act } from "react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Mordida from "@/pages/Mordida";
import { VARIANTE_POR_TOKEN } from "@/lib/checkoutShopify";
import { FRETE_GRATIS } from "@/lib/oferta";

/**
 * STICKY DA LP /mordida — a barra só pode aparecer DEPOIS que o CTA da hero
 * sai da tela.
 *
 * POR QUE ESTE TESTE EXISTE (27/07/26): a alternância nunca pôde ser conferida
 * no navegador — o pane de teste não entrega callbacks de IntersectionObserver
 * nem aplica scroll programático. Três tentativas deram três resultados
 * contraditórios do MESMO código. Aqui a IO é dublada, então o disparo é
 * determinístico: se alguém inverter a condição, o teste cai.
 */

type IOCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

let disparar: IOCallback | null = null;
let observados: Element[] = [];
let desconectou = false;

class IOFake {
  constructor(cb: IOCallback) {
    disparar = cb;
  }
  observe(el: Element) {
    observados.push(el);
  }
  disconnect() {
    desconectou = true;
  }
  unobserve() {}
  takeRecords() {
    return [];
  }
}

const renderizar = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Mordida />
      </MemoryRouter>
    </HelmetProvider>
  );

const barra = () => document.querySelector(".mdp-sticky-cta")!;
const visivel = () => barra().className.includes("is-visivel");

beforeEach(() => {
  disparar = null;
  observados = [];
  desconectou = false;
  vi.stubGlobal("IntersectionObserver", IOFake);
});

describe("sticky da LP /mordida", () => {
  it("nasce escondido e fora do alcance de leitor de tela", () => {
    renderizar();
    expect(visivel()).toBe(false);
    expect(barra().getAttribute("aria-hidden")).toBe("true");
  });

  it("observa o CTA da hero — não o banner, que não existe mais", () => {
    renderizar();
    expect(observados).toHaveLength(1);
    expect(observados[0]).toHaveClass("mdp-hero-cta-wrap");
  });

  it("APARECE quando o CTA da hero sai da tela", () => {
    renderizar();
    act(() => disparar!([{ isIntersecting: false }]));
    expect(visivel()).toBe(true);
    expect(barra().getAttribute("aria-hidden")).toBe("false");
  });

  it("SOME quando volta pro topo e o CTA reaparece", () => {
    renderizar();
    act(() => disparar!([{ isIntersecting: false }])); // rolou
    expect(visivel()).toBe(true);
    act(() => disparar!([{ isIntersecting: true }])); // voltou
    expect(visivel()).toBe(false);
  });

  it("desconecta o observer ao desmontar (sem vazamento)", () => {
    const { unmount } = renderizar();
    unmount();
    expect(desconectou).toBe(true);
  });

  it("sem IntersectionObserver, mostra a barra em vez de esconder pra sempre", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    renderizar();
    expect(visivel()).toBe(true);
  });

  /* 03/12/2026: desde 28/07 a Mordida AVULSA é o produto principal (o kit virou o link
     secundário) e, desde a virada de 01/12, o botão vai ao carrinho da Shopify. A variante
     sai da tabela do checkout, não de um número escrito aqui. */
  it("o botão do sticky leva ao carrinho da Shopify com a Mordida, com cta_pos=sticky", () => {
    renderizar();
    const link = barra().querySelector("a")!;
    const url = new URL(link.getAttribute("href")!);
    expect(url.hostname).toBe("www.comidadedragao.com.br");
    expect(url.pathname).toBe(`/cart/${VARIANTE_POR_TOKEN.AK5VFR5RLO.variante}:1`);
    expect(url.searchParams.get("attributes[cta_pos]")).toBe("sticky");
  });
});

describe("bloco da oferta", () => {
  /* 03/12/2026: sem preço escrito no teste (preço muda na loja). O que se trava é que
     a oferta e a barra mostram o MESMO preço, que o botão vai ao carrinho, e que a página
     não promete frete grátis enquanto a chave FRETE_GRATIS estiver desligada. */
  it("mostra o mesmo preço na oferta e na barra, e o botão de compra vai ao carrinho", () => {
    renderizar();
    const preco = document.querySelector(".mdp-oferta-preco-valor")!.textContent!.trim();
    expect(preco).toMatch(/^R\$ \d+,\d{2}$/);
    expect(document.querySelector(".mdp-sticky-price")!.textContent).toContain(preco);
    const botao = document.querySelector<HTMLAnchorElement>('a[data-cta="oferta"]')!;
    expect(new URL(botao.href).pathname).toBe(`/cart/${VARIANTE_POR_TOKEN.AK5VFR5RLO.variante}:1`);
  });

  it("não promete frete grátis com a chave desligada", () => {
    renderizar();
    if (!FRETE_GRATIS) expect(document.body.textContent ?? "").not.toMatch(/frete grátis/i);
  });

  it("não chama o PRODUTO de hipoalergênico em lugar nenhum", () => {
    renderizar();
    const texto = document.body.textContent ?? "";
    // O claim válido é sempre sobre a PROTEÍNA. Se aparecer "produto
    // hipoalergênico" ou um selo solto, é regressão de claim.
    expect(texto).not.toMatch(/produto\s+hipoalerg/i);
  });
});
