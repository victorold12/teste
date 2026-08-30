import { faq } from "@/config/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Tokenized } from "@/components/ui/Tokenized";

const GROUPS = [
  { id: "produto", label: "O produto" },
  { id: "oferta", label: "A oferta" },
  { id: "uso", label: "Uso e limites" },
] as const;

export function Faq() {
  return (
    <section id="faq" className="section bg-bone">
      <div className="shell">
        <SectionHead
          index="10"
          eyebrow="Perguntas"
          title={<>As dúvidas que aparecem antes da compra.</>}
          align="wide"
        />

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {GROUPS.map((group, gi) => {
            const items = faq.filter((f) => f.group === group.id);
            return (
              <div key={group.id} className="lg:col-span-4">
                <Reveal delay={gi * 60}>
                  <h3 className="t-label border-b border-ink-text/25 pb-3 opacity-65">
                    {group.label}
                  </h3>
                </Reveal>
                <div>
                  {items.map((item, i) => (
                    <Reveal key={item.q} delay={i * 30}>
                      {/* <details> dá teclado e leitor de tela de graça, sem JS. */}
                      <details className="group border-b border-ink-text/14">
                        <summary className="flex cursor-pointer list-none items-start gap-4 py-4 [&::-webkit-details-marker]:hidden">
                          <span className="t-small flex-1 font-semibold">
                            <Tokenized text={item.q} />
                          </span>
                          <span
                            aria-hidden
                            className="relative mt-1.5 h-2.5 w-2.5 shrink-0 opacity-65"
                          >
                            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-200 ease-[var(--ease-out-strong)] group-open:scale-y-0" />
                          </span>
                        </summary>
                        <p
                          className="t-small pb-5 pr-8 opacity-70"
                          style={{ animation: "fadeSwap 240ms var(--ease-out-strong)" }}
                        >
                          <Tokenized text={item.a} />
                        </p>
                      </details>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
