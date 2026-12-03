/* ── TÍTULO, DESCRIÇÃO E PRÉVIA DE CADA ROTA: UM LUGAR SÓ (03/12/2026) ─────────
   Antes, o texto morava em dois lugares: no <PageMeta> de cada página (que só vale
   depois que o JavaScript roda) e numa lista à parte no vite.config.ts (o HTML fixo
   que o WhatsApp, o Facebook e outros robôs leem). Só 6 rotas estavam na lista, e as
   outras entregavam a descrição genérica do "Hub do Dragão" (medido no ar em 02/12:
   6 de 7 rotas).
   Agora as duas coisas leem daqui:
     · o <PageMeta rota="/x" /> de cada página;
     · o build (vite.config.ts), que gera dist/<rota>/index.html com o <head> certo,
       o canonical, os dados estruturados e o sitemap.xml.
   🔴 Rota nova no App.tsx entra aqui também: o teste src/test/metas.test.ts falha sem ela.
   Regras do texto: sem travessão; título termina em " | Comida de Dragão"; descrição
   até 160 caracteres; só diz o que a própria página diz (claim novo não entra aqui);
   sem preço de produto fora de campanha (preço é estado vivo e muda na loja).
   Imagem de prévia: JPG ou PNG. WebP o WhatsApp e o Facebook não mostram; sem imagem,
   vale a og-default.jpg. */
import { fg } from "./oferta";
import { FIM_POR_EXTENSO, JANELA_POR_EXTENSO } from "./blackNovember";

export const SITE = "https://caverna.comidadedragao.com.br";
export const IMAGEM_PADRAO = "/assets/images/og-default.jpg";
export const MARCA = "Comida de Dragão";

export interface Meta {
  title: string;
  description: string;
  /** caminho no portal ou URL absoluta; JPG ou PNG */
  image?: string;
  /** página que não deve aparecer no Google (interna, variante de anúncio, campanha encerrada) */
  noindex?: boolean;
  /** entra no sitemap.xml */
  sitemap?: boolean;
  /** não gera HTML fixo: rota que hoje só redireciona (campanha encerrada) */
  semHtmlFixo?: boolean;
}

const JANELA = JANELA_POR_EXTENSO[0].toUpperCase() + JANELA_POR_EXTENSO.slice(1);
const t = (s: string) => `${s} | ${MARCA}`;

export const METAS: Record<string, Meta> = {
  /* ── Institucional ───────────────────────────────────────────────────── */
  "/": {
    title: t("Proteína de inseto pra pets"),
    description: "Nojento é o desperdício. Proteína de inseto pra pets, com 88,9% de digestibilidade, feita na nossa biofábrica em Cachoeiras de Macacu.",
    sitemap: true,
  },
  "/produtos": {
    title: t("Produtos"),
    description: "A linha de proteína de inseto BSF pra pets: Original, Mordida, Suplementos, Rango do Dragão e GRUB, para cães, gatos, répteis e anfíbios.",
    image: "/assets/images/og-default.jpg",
    sitemap: true,
  },
  "/ciencia": {
    title: t("10 motivos científicos"),
    description: "A ciência por trás do petisco de larva BSF: alergia alimentar, digestão, aprovação do MAPA e custo-benefício. 10 motivos, com a fonte de cada um.",
    sitemap: true,
  },
  "/biblioteca": {
    title: t("Biblioteca científica"),
    description: "17 estudos revisados por pares sobre proteína de inseto BSF na alimentação de cães e gatos: digestibilidade, microbiota, alergia e revisões.",
    sitemap: true,
  },
  "/imprensa": {
    title: t("Imprensa"),
    description: "O que a imprensa fala da Comida de Dragão, da Lets Fly e da proteína de inseto: Globo, G1, BBC, Exame, ArchDaily e mais.",
    sitemap: true,
  },
  "/lojas": {
    title: t("Onde encontrar"),
    description: "+30 lojas parceiras em SP, RJ e todo o Brasil. Encontre a Comida de Dragão perto de você.",
    sitemap: true,
  },
  "/impacto": {
    title: t("Impacto"),
    description: "Por que a Comida de Dragão usa inseto: o resíduo orgânico que vira lixo, o custo da pecuária e o que a Mosca Soldado Negra muda nessa conta.",
  },
  "/quizzes": {
    title: t("Quizzes do Dragão"),
    description: "8 quizzes pra descobrir quem você é como tutor: personalidade, nojo, consciência ambiental, conhecimento, pet, revolução, estilo e alimentação.",
    sitemap: true,
  },
  "/qual-dragao": {
    title: t("Que dragão mora na sua casa?"),
    description: "Seis perguntas sobre o seu pet. No fim, o veredito do Dragão, com a foto dele dentro, pra você guardar.",
    image: "/assets/images/og-qual-dragao.jpg",
  },
  "/matilde": {
    title: t("Quero alimentar bem, com a Matilde"),
    description: "Um ingrediente. No mínimo 40% de proteína, podendo chegar a 45%. Zero conservante. O petisco que tutores que pesquisam escolhem.",
    sitemap: true,
  },

  /* ── Creators e parceiros ────────────────────────────────────────────── */
  "/parceiros": {
    title: t("Parceiros"),
    description: "Seja creator da Comida de Dragão: comissão de até 18%, produto a cada vídeo, cupom exclusivo e liberdade criativa. Entra na matilha.",
    sitemap: true,
  },
  "/quero-ser-dragao": {
    title: t("Quero ser Dragão"),
    description: "Seja parceiro da Comida de Dragão: produtos pra testar, cupom exclusivo e comissão por venda. Entra na matilha.",
    sitemap: true,
  },
  "/veterinarios": {
    title: t("Vet parceiro"),
    description: "Seja veterinário parceiro da Comida de Dragão: amostras pra pacientes, cupom exclusivo, comissão por indicação e treinamento técnico.",
    sitemap: true,
  },
  "/matilha": {
    title: t("Bem-vindo à Matilha"),
    description: "Onboarding de creators da Comida de Dragão: do primeiro acesso ao Inflowz até a ideia do primeiro post. Você é da matilha agora.",
  },
  "/painel": { title: "Meu painel | Matilha do Dragão", description: "Painel do creator da Matilha do Dragão.", noindex: true },
  /* demonstração do painel com dados fictícios, para quem é de fora (25/11/2026) */
  "/demo": { title: "Demonstração do painel | Matilha do Dragão", description: "Demonstração do painel do creator da Matilha do Dragão, com dados fictícios.", noindex: true },
  "/onboarding": { title: t("Manual do Criador"), description: "Manual do Criador da Casa de Lives: entre na nossa matilha.", noindex: true },
  "/obrigado": { title: t("Acesso liberado"), description: "Você está dentro da caverna do Dragão.", noindex: true },

  /* ── LPs de venda ────────────────────────────────────────────────────── */
  "/original": {
    title: t("Original, petisco hipoalergênico de inseto"),
    description: "Petisco com proteína única de Mosca Soldado Negra. Hipoalergênico, no mínimo 40% de proteína, podendo chegar a 45%, e 88,9% de digestibilidade.",
    sitemap: true,
  },
  "/suplemento": {
    title: t("Suplemento Integral, proteína de inseto para cães"),
    description: "Suplemento em pó com no mínimo 40% de proteína de Mosca Soldado Negra, podendo chegar a 45%. Hipoalergênico, com cúrcuma e spirulina.",
    image: "/assets/images/produtos/suplemento-integral-og.jpg",
    sitemap: true,
  },
  "/mordida": {
    title: t("Mordida de Dragão, petisco natural de inseto"),
    description: "O novo Mordida de Dragão: petisco natural com 24% de proteína de inseto, sem grão e sem glúten. São 7 dias para devolver, com o produto lacrado.",
  },
  "/dupla": {
    title: t("Kit Original + Mordida"),
    description: "Larva de inseto, comida de verdade. O raro petisco que o cão vira vício e o corpo aproveita. Kit com o Original e o Mordida.",
    image: "https://cdn.shopify.com/s/files/1/0895/4311/5055/files/kit-petiscos.png?v=1785150064",
  },
  "/curiosidade": {
    title: t("O petisco que seu cão ama e que faz bem"),
    description: `Larva de inseto: 1 ingrediente, 88,9% digestível, comida de verdade. O raro petisco que o cão vira vício e o corpo aproveita. Kit Cachorro${fg(" com frete grátis", "")}.`,
    sitemap: true,
  },
  "/alergia": {
    title: t("Cão se coça sem parar? Pode ser alergia alimentar"),
    description: "Cão que se coça sem parar pode estar reagindo à proteína que come todo dia. Petisco e suplemento de proteína de inseto, nova pro corpo dele.",
    sitemap: true,
  },
  "/idoso": {
    title: t("Suplemento para cão idoso"),
    description: "Suplemento para cachorro idoso à base de proteína de inseto: altamente digestível, com glucosamina natural pra articulação, músculo e disposição.",
    sitemap: true,
  },
  "/gatos": {
    title: t("Para quem tem gato: proteína de inseto com taurina"),
    description: "Kit para Gatos: larvinhas inteiras e um pó com taurina pra misturar na comida. Proteína que ele nunca comeu. 7 dias para devolver, lacrado.",
    sitemap: true,
  },
  "/rango": {
    title: t("Rango do Dragão, alimento completo feito com inseto"),
    description: "Comida natural úmida e completa para cães adultos, com proteína de inseto. Pouch de 500 g.",
    sitemap: true,
  },
  "/grub": {
    title: t("Alimento para répteis e anfíbios, três insetos num pó"),
    description: "Alimento em pó de três insetos (larva, grilo e tenébrio), já com o cálcio certo. Mistura com água e vira gel. Para gecko, teiú, dragão-barbudo e mais.",
    image: "/assets/images/produtos/grub-frente-og.png",
  },
  "/conheca": {
    title: t(`Conheça o Kit Cachorro com 10% off${fg(" e frete grátis", "")}`),
    description: `Alimento pra pet feito de larva de inseto: hipoalergênico, digestível e o seu cão ama. Kit Cachorro com o cupom BEMZAO (10% off)${fg(" e frete grátis", "")}.`,
  },
  /* desativada desde 18/08/2026: fora do Google; os números de avaliações saíram (estavam parados) */
  "/oquefalam": {
    title: t("O que falam da Comida de Dragão"),
    description: "Avaliações de clientes da Comida de Dragão, sem filtro e sem roteiro: o que a matilha escreveu de verdade.",
    noindex: true,
  },

  /* ── Variantes do Google Ads: fora do Google orgânico (têm cupom no link) ── */
  "/g/alergia": {
    title: t("Cão se coça sem parar? Pode ser alergia alimentar"),
    description: "Cão que se coça sem parar pode estar reagindo à proteína que come todo dia. Petisco e suplemento de proteína de inseto, nova pro corpo dele.",
    noindex: true,
  },
  "/g/idoso": {
    title: t("Suplemento para cão idoso"),
    description: "Suplemento para cachorro idoso à base de proteína de inseto: no mínimo 40% de proteína, podendo chegar a 45%, altamente digestível, ômegas 6 e 9.",
    noindex: true,
  },
  "/g/gato-coceira": {
    title: t("Gato se coçando e perdendo pelo? Pode ser a comida"),
    description: "Gato que se coça, se lambe demais e perde pelo, e a pulga já foi descartada. Proteína nova de inseto. Kit para Gatos com taurina.",
    noindex: true,
  },
  "/g/grub": {
    title: t("Alimento para répteis e anfíbios, três insetos num pó"),
    description: "Alimento em pó de três insetos (larva, grilo e tenébrio), já com o cálcio certo. Mistura com água e vira gel. Para gecko, teiú, dragão-barbudo e mais.",
    image: "/assets/images/produtos/grub-frente-og.png",
    noindex: true,
  },
  "/g/inseto": {
    title: t("Proteína de inseto para cachorro"),
    description: `Petisco de larva de inseto para cães: no mínimo 40% de proteína, podendo chegar a 45%, 88,9% digestível, 1 ingrediente. Kit Cachorro com 10% off${fg(" e frete grátis", "")}.`,
    noindex: true,
  },

  /* ── Campanhas encerradas: a rota hoje redireciona (App.tsx), então não ganha
        HTML fixo nem entra no Google. O texto fica para a página, se voltar. ── */
  "/halloween": {
    title: t("Larvas e Travessuras"),
    description: "Halloween da Comida de Dragão: compre um kit e ganhe um suplemento. Só até 31/10.",
    image: "/assets/images/og-halloween.jpg",
    noindex: true,
    semHtmlFixo: true,
  },
  "/halloween-gato": {
    title: t("Halloween dos gatos"),
    description: "Suplemento para Gatos de R$ 110 por R$ 85. Rico em taurina. Só até 31/10.",
    noindex: true,
    semHtmlFixo: true,
  },
  "/black-november": {
    title: t("Black November"),
    description: `Compre um kit e ganhe um suplemento. E o suplemento avulso pela metade do preço. ${JANELA}.`,
    noindex: true,
    semHtmlFixo: true,
  },
  "/black-november-gato": {
    title: t("Black November dos gatos"),
    description: `O suplemento do seu gato de R$ 110 por R$ 82,50 (25% OFF). ${JANELA}.`,
    noindex: true,
    semHtmlFixo: true,
  },
  "/black-november-topo": {
    title: t("Kit Completo para Cães na Black Flyday"),
    description: `Black Flyday: o Kit Completo de proteína de larva para cães (Original, Mordida e Suplemento) de R$ 184,60 por R$ 92,30. Até ${FIM_POR_EXTENSO}.`,
    noindex: true,
    semHtmlFixo: true,
  },
  /* webinar de 08/09/2026 e Semana do Meio Ambiente: já passaram */
  "/webinar": {
    title: t("Webinar: inseto e cogumelo no seu pet"),
    description: "Comida de Dragão e Cogumelos Pet falam de inovação no mercado pet: como inseto e cogumelo beneficiam cão e gato. Foi em 08/09/2026.",
    noindex: true,
  },
  "/planeta-dragao": {
    title: t("Planeta Dragão, bom pro pet e pro planeta"),
    description: "Ajude o Draga a limpar a cidade, ganhe o pote e vire o Drakão. Petisco BSF que cuida do pet e do planeta.",
    image: "/assets/games/planeta/drakao_color.png",
    noindex: true,
  },

  /* 404 */
  "*": { title: t("Não encontrado"), description: "O Dragão não achou essa página. Volta pro hub.", noindex: true },
};

/** rotas do App.tsx que só redirecionam: não têm texto próprio */
export const ROTAS_SO_REDIRECIONAM = ["/portal", "/gato-coceira"];

export const urlAbsoluta = (caminho: string) => (caminho.startsWith("http") ? caminho : `${SITE}${caminho}`);

/** Dados estruturados (schema.org). Organization vai em toda página; WebSite só na home.
    Sem Product com preço: o preço é da loja, e a página do produto na Shopify já informa
    o Google com o preço vivo. */
export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: MARCA,
  url: "https://www.comidadedragao.com.br",
  logo: `${SITE}/assets/images/logo-perfil.png`,
  sameAs: ["https://www.instagram.com/comidadedragao"],
  parentOrganization: { "@type": "Organization", name: "Lets Fly" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-21-3950-0576",
    contactType: "customer service",
    areaServed: "BR",
    availableLanguage: "Portuguese",
  },
};
export const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: MARCA,
  url: `${SITE}/`,
  inLanguage: "pt-BR",
};
