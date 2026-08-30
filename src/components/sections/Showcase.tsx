"use client";

import { useEffect, useRef, useState } from "react";
import { showcases, type ShowcaseItem, type ShowcaseKey } from "@/config/showcases";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButton } from "@/components/ui/BuyButton";
import { cx } from "@/lib/utils";

const CATEGORIES: {
  id: ShowcaseKey;
  tag: string;
  tool: string;
  dropPath: string;
  note: string;
}[] = [
  { id: "flow", tag: "Vídeo", tool: "Flow", dropPath: "/showcase/flow/", note: "Cenas geradas com o Veo 3.1." },
  { id: "gemini", tag: "Imagem", tool: "Nano Banana Pro", dropPath: "/showcase/gemini/", note: "Criação e edição em alta resolução." },
  { id: "deepResearch", tag: "Pesquisa", tool: "Deep Research", dropPath: "/showcase/deep-research/", note: "Relatórios com fontes citadas." },
  { id: "notebooklm", tag: "Estudo", tool: "Gemini Notebook", dropPath: "/showcase/notebooklm/", note: "Fontes reunidas virando resposta." },
  { id: "coding", tag: "Código", tool: "Antigravity · Jules", dropPath: "/showcase/coding/", note: "Tarefas de desenvolvimento resolvidas." },
  { id: "workspace", tag: "Produtividade", tool: "Gemini no Workspace", dropPath: "/showcase/workspace/", note: "Gmail, Docs e Planilhas." },
];

/**
 * Mosaico de quatro posições. Em cada linha o quadro largo carrega a proporção
 * e o estreito estica para acompanhar — assim as duas alturas batem sem que a
 * largura passe a derivar da altura (o que estouraria a coluna).
 */
const SLOTS = [
  { span: "lg:col-span-3", ratio: "16/9" as const, fill: false },
  { span: "lg:col-span-2", ratio: "4/3" as const, fill: true },
  { span: "lg:col-span-2", ratio: "4/3" as const, fill: true },
  { span: "lg:col-span-3", ratio: "16/9" as const, fill: false },
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<ShowcaseItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cat = CATEGORIES[active];
  const items = showcases[cat.id];

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <section id="demonstracoes" className="on-ink section">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="flex items-baseline gap-4 border-t border-white/15 pt-4">
              <span className="t-label opacity-65">06</span>
              <span className="t-label opacity-70">Demonstrações</span>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="t-h2 mt-7 max-w-[20ch] text-balance">
                Veja o que dá para criar{" "}
                <span className="text-bone-faint">com o plano ligado.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={110} className="lg:col-span-5">
            <p className="t-body max-w-[44ch] text-bone-muted">
              Cada exemplo aqui é feito com as próprias ferramentas do plano — sem
              banco de imagens e sem resultado atribuído a terceiros.
            </p>
          </Reveal>
        </div>

        {/* Categorias */}
        <div
          role="tablist"
          aria-label="Categorias de demonstração"
          className="rail mt-12 flex gap-2 overflow-x-auto border-y border-white/12 py-3 lg:mt-14"
        >
          {CATEGORIES.map((c, i) => {
            const selected = i === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(i)}
                className={cx(
                  "t-label flex min-h-11 shrink-0 items-center rounded-[3px] border px-4 transition-colors duration-200",
                  selected
                    ? "border-bone-text/70 bg-bone text-ink"
                    : "border-white/15 text-bone-muted hover:border-white/35 hover:text-bone-text",
                )}
              >
                {c.tag}
              </button>
            );
          })}
        </div>

        <Reveal delay={60}>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="t-label opacity-70">{cat.tool}</p>
            <p className="t-small text-bone-faint">{cat.note}</p>
          </div>
        </Reveal>

        {/* Grade */}
        <div
          key={cat.id}
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          style={{ animation: "fadeSwap 300ms var(--ease-out-strong)" }}
        >
          {SLOTS.map((slot, n) => {
            const item = items[n];
            const inner = (
              <MediaSlot
                item={item}
                label={`${cat.tag} · ${cat.tool}`}
                dropPath={cat.dropPath}
                ratio={slot.ratio}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                className={cx("text-bone-text", slot.fill && "lg:aspect-auto lg:h-full")}
              />
            );
            return (
              <div key={n} className={slot.span}>
                {item ? (
                  <button
                    type="button"
                    onClick={() => setLightbox(item)}
                    className="group block w-full text-left"
                  >
                    <span className="sr-only">Ampliar: {item.alt}</span>
                    <span className="block transition-transform duration-300 ease-[var(--ease-out-strong)] motion-safe:group-hover:scale-[1.01]">
                      {inner}
                    </span>
                  </button>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>

        {items.length > SLOTS.length ? (
          <p className="t-small mt-5 text-bone-faint">
            + {items.length - SLOTS.length} outros exemplos nesta categoria.
          </p>
        ) : null}

        <Reveal delay={80}>
          <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="t-body max-w-[44ch] text-bone-muted">
              As mesmas ferramentas ficam disponíveis na sua conta durante todo o período.
            </p>
            <BuyButton from="showcase" className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/92 p-4 sm:p-8"
          onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
          style={{ animation: "fadeSwap 200ms var(--ease-out-strong)" }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setLightbox(null)}
            className="t-label absolute right-4 top-4 rounded-[3px] border border-white/20 px-3 py-2 text-bone-text sm:right-8 sm:top-8"
          >
            Fechar
          </button>
          <div className="w-full max-w-5xl">
            <MediaSlot
              item={lightbox}
              label={lightbox.alt}
              dropPath=""
              sizes="90vw"
              className="text-bone-text"
            />
            <p className="t-small mt-4 text-bone-muted">{lightbox.caption ?? lightbox.alt}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
