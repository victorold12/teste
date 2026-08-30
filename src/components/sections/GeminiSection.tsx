"use client";

import { useState } from "react";
import { showcases, type ShowcaseKey } from "@/config/showcases";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";

type Case = {
  from: string;
  to: string;
  body: string;
  meta: string;
  key: ShowcaseKey;
  dropPath: string;
};

/** Casos de uso, não lista de recursos. Cada um aponta para a sua pasta de mídia. */
const CASES: Case[] = [
  {
    from: "De uma dúvida solta",
    to: "a um relatório com fontes",
    body: "O Deep Research abre a pergunta em várias frentes, percorre a web, cruza o que achou e devolve um documento referenciado. Dá para entregar os seus próprios arquivos como ponto de partida e mandar o resultado direto para o Canvas.",
    meta: "Deep Research · Canvas",
    key: "deepResearch",
    dropPath: "/showcase/deep-research/",
  },
  {
    from: "De um PDF de 300 páginas",
    to: "a uma resposta objetiva",
    body: "Contrato, edital, artigo, planilha exportada. Você sobe o arquivo e pergunta o que precisa saber — sem ler tudo antes para descobrir se vale a pena ler tudo.",
    meta: "Análise de arquivos",
    key: "gemini",
    dropPath: "/showcase/gemini/",
  },
  {
    from: "De um repositório parado",
    to: "a uma tarefa concluída",
    body: "O Antigravity coloca o modelo dentro do ambiente de desenvolvimento e o Jules assume tarefas de código de forma assíncrona: você descreve o que precisa e volta depois para revisar.",
    meta: "Antigravity · Jules",
    key: "coding",
    dropPath: "/showcase/coding/",
  },
  {
    from: "De uma caixa de entrada cheia",
    to: "a um dia resolvido",
    body: "O mesmo assistente aparece dentro do Gmail, do Docs e das Planilhas — escrevendo, revisando e resumindo onde o trabalho já acontece, sem copiar e colar de um chat para outro.",
    meta: "Gemini no Workspace · requer 18+",
    key: "workspace",
    dropPath: "/showcase/workspace/",
  },
];

export function GeminiSection() {
  const [active, setActive] = useState(0);
  const c = CASES[active];

  return (
    <section id="gemini" className="section bg-bone">
      <div className="shell">
        <SectionHead
          index="04"
          eyebrow="Gemini"
          title={
            <>
              O modelo é o mesmo.{" "}
              <span className="opacity-[0.55] sm:block">O que muda é onde ele entra.</span>
            </>
          }
          lede="Com o plano Pro você usa o Gemini 3.1 Pro com limites bem maiores que os da conta gratuita — e ele deixa de ser uma aba separada para virar parte das ferramentas que você já usa."
          align="wide"
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Seletor de caso */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Casos de uso do Gemini"
              aria-orientation="vertical"
              className="border-t border-ink-text/14"
            >
              {CASES.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.to}
                    role="tab"
                    id={`gem-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="gem-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        const n = (i + 1) % CASES.length;
                        setActive(n);
                        document.getElementById(`gem-tab-${n}`)?.focus();
                      }
                      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        const n = (i - 1 + CASES.length) % CASES.length;
                        setActive(n);
                        document.getElementById(`gem-tab-${n}`)?.focus();
                      }
                    }}
                    className={cx(
                      "relative block w-full border-b border-ink-text/14 py-6 pl-5 pr-2 text-left transition-colors duration-200",
                      selected ? "text-ink-text" : "text-ink-muted hover:text-ink-text",
                    )}
                  >
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 top-0 w-px origin-top bg-ink-text transition-transform duration-300 ease-[var(--ease-out-strong)]"
                      style={{ transform: selected ? "scaleY(1)" : "scaleY(0)" }}
                    />
                    <span className="t-small block text-ink-faint">{item.from}</span>
                    <span className="mt-1.5 block font-display text-[1.2rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[1.35rem]">
                      {item.to}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Painel */}
          <Reveal delay={70} className="lg:col-span-7">
            <div id="gem-panel" role="tabpanel" aria-labelledby={`gem-tab-${active}`}>
              <div key={c.key} style={{ animation: "fadeSwap 280ms var(--ease-out-strong)" }}>
                <MediaSlot
                  item={showcases[c.key][0]}
                  label={`${c.from} ${c.to}`}
                  dropPath={c.dropPath}
                  ratio="3/2"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="text-ink-text"
                />
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                  <p className="t-body max-w-[52ch] opacity-70">{c.body}</p>
                  <p className="t-label shrink-0 opacity-65">{c.meta}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
