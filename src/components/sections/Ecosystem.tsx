"use client";

import { useId, useState } from "react";
import { tools, statusLabel, type Tool } from "@/config/catalog";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";

const ACCENT: Record<Tool["accent"], string> = {
  blue: "var(--color-mark-blue)",
  red: "var(--color-mark-red)",
  yellow: "var(--color-mark-yellow)",
  green: "var(--color-mark-green)",
};

/** `titled=false` no mobile: o nome já está na linha que abriu o detalhe. */
function Detail({ tool, titled = true }: { tool: Tool; titled?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      {titled ? (
        <>
          <p className="t-label mb-4 opacity-65">{tool.kind}</p>
          <h3 className="t-h3">{tool.name}</h3>
        </>
      ) : null}
      <p className={cx("t-body max-w-[46ch] opacity-70", titled && "mt-4")}>{tool.summary}</p>

      {tool.specs?.length ? (
        <ul className="mt-7 space-y-3 border-t border-current/12 pt-6">
          {tool.specs.map((spec) => (
            <li key={spec} className="t-small flex gap-3 opacity-75">
              <span
                aria-hidden
                className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full"
                style={{ background: ACCENT[tool.accent] }}
              />
              {spec}
            </li>
          ))}
        </ul>
      ) : null}

      <ul className="mt-auto flex flex-wrap gap-2 pt-7">
        {tool.status.map((s) => (
          <li
            key={s}
            className="t-label rounded-[3px] border border-current/20 px-2 py-1 opacity-70"
          >
            {statusLabel[s]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const current = tools[active];

  return (
    <section id="ecossistema" className="section bg-bone">
      {/* Faixa de leitura rápida: o tamanho do pacote antes de qualquer explicação. */}
      <div className="mb-16 overflow-hidden border-y border-ink-text/12 py-3.5 sm:mb-20">
        <div className="marquee-track" aria-hidden>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {tools.map((t) => (
                <span key={t.id} className="t-label flex items-center whitespace-nowrap px-5 opacity-65">
                  <span
                    className="mr-2.5 h-1 w-1 rounded-full"
                    style={{ background: ACCENT[t.accent] }}
                  />
                  {t.name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">
          Incluídos no plano: {tools.map((t) => t.name).join(", ")}.
        </p>
      </div>

      <div className="shell">
        <SectionHead
          index="01"
          eyebrow="O ecossistema"
          title={
            <>
              Dez frentes diferentes,{" "}
              <span className="opacity-[0.55]">uma assinatura só.</span>
            </>
          }
          lede="A maior parte das pessoas assina achando que está comprando um chat. O que existe dentro do plano é um conjunto de produtos que se conversam — cada um com o seu próprio uso."
          align="wide"
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Índice */}
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-ink-text/12">
              {tools.map((tool, i) => {
                const selected = i === active;
                return (
                  <li key={tool.id} className="border-b border-ink-text/12">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={selected}
                      aria-controls={`${uid}-${tool.id}`}
                      className={cx(
                        "group flex w-full items-center gap-4 py-4 text-left transition-colors duration-200",
                        selected ? "text-ink-text" : "text-ink-muted hover:text-ink-text",
                      )}
                    >
                      <span className="t-label w-6 shrink-0 tabular-nums text-ink-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200 ease-[var(--ease-out-strong)]"
                        style={{
                          background: ACCENT[tool.accent],
                          transform: selected ? "scale(1.6)" : "scale(1)",
                        }}
                      />
                      <span className="font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
                        {tool.name}
                      </span>
                      <span className="t-small ml-auto hidden shrink-0 text-ink-faint sm:block">
                        {tool.kind}
                      </span>
                    </button>

                    {/* No mobile o detalhe abre aqui mesmo, sem tirar a pessoa do lugar. */}
                    <div
                      id={`${uid}-${tool.id}`}
                      hidden={!selected}
                      className="pb-7 pl-10 pr-2 lg:hidden"
                    >
                      <Detail tool={tool} titled={false} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Detalhe (desktop) */}
          <Reveal delay={80} className="hidden lg:col-span-6 lg:col-start-7 lg:block">
            <div
              key={current.id}
              className="sticky top-28 min-h-[26rem] border-l border-ink-text/12 pl-10"
              style={{ animation: "fadeSwap 260ms var(--ease-out-strong)" }}
            >
              <Detail tool={current} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
