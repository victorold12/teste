/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ARQUITETURA DE MÍDIA — onde você adiciona as demonstrações depois
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  1. Coloque o arquivo em  /public/showcase/<pasta>/
 *  2. Adicione uma entrada no array correspondente abaixo
 *  3. Pronto. O layout troca sozinho do placeholder para a sua mídia.
 *
 *  Enquanto um array estiver vazio, a seção renderiza um placeholder que faz
 *  parte da direção de arte (não um retângulo cinza).
 *
 *  Formatos: use .webp / .avif para imagem e .mp4 (H.264) para vídeo.
 *  Todo vídeo deve ter um `poster` — é ele que aparece antes do play.
 */

export type ShowcaseItem = {
  /** Caminho a partir de /public. Ex.: "/showcase/flow/flow-01.mp4" */
  src: string;
  type: "video" | "image";
  /** Frame de capa do vídeo. Ex.: "/showcase/flow/flow-01.jpg" */
  poster?: string;
  /** Texto alternativo — obrigatório para acessibilidade e SEO. */
  alt: string;
  /** Legenda curta exibida sobre a mídia. Opcional. */
  caption?: string;
  /** Proporção do frame. Padrão: "16/9". */
  ratio?: "21/9" | "16/9" | "4/3" | "1/1" | "9/16" | "3/2";
};

export type ShowcaseKey =
  | "flow"
  | "gemini"
  | "notebooklm"
  | "deepResearch"
  | "coding"
  | "workspace";

export const showcases: Record<ShowcaseKey, ShowcaseItem[]> = {
  // ── /public/showcase/flow ──────────────────────────────────────────────────
  // Vídeos gerados por você no Google Flow.
  // Ex.: { src: "/showcase/flow/flow-01.mp4", type: "video",
  //        poster: "/showcase/flow/flow-01.jpg", alt: "Cena gerada no Flow" }
  flow: [],

  // ── /public/showcase/gemini ────────────────────────────────────────────────
  // Imagens criadas/editadas no Gemini (Nano Banana Pro).
  // Ex.: { src: "/showcase/gemini/gemini-01.webp", type: "image", alt: "..." }
  gemini: [],

  // ── /public/showcase/notebooklm ────────────────────────────────────────────
  // Prints do Gemini Notebook, Audio Overviews (.mp4 com poster) ou materiais.
  notebooklm: [],

  // ── /public/showcase/deep-research ─────────────────────────────────────────
  // Prints de relatórios do Deep Research.
  deepResearch: [],

  // ── /public/showcase/coding ────────────────────────────────────────────────
  // Prints do Antigravity / Jules resolvendo algo real.
  coding: [],

  // ── /public/showcase/workspace ─────────────────────────────────────────────
  // Gemini dentro de Gmail, Docs e Planilhas.
  workspace: [],
};

export const hasMedia = (key: ShowcaseKey) => showcases[key].length > 0;
