import { steps } from "@/config/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Tokenized } from "@/components/ui/Tokenized";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section bg-bone">
      <div className="shell">
        <SectionHead
          index="08"
          eyebrow="Como funciona"
          title={<>Da compra ao primeiro uso.</>}
          lede="O processo é o mesmo para todo mundo e está descrito aqui sem letra miúda. O que ainda estiver marcado como “a definir” será preenchido antes da página entrar no ar."
          align="wide"
        />

        <ol className="mt-14 grid gap-px overflow-hidden border border-ink-text/16 bg-ink-text/16 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 55} as="li" className="bg-bone p-7 lg:p-8">
              <div className="flex h-full flex-col">
                <span className="t-label opacity-65">{s.n}</span>
                <h3 className="t-h3 mt-6 text-[1.15rem] text-balance sm:text-[1.25rem]">
                  <Tokenized text={s.title} />
                </h3>
                <p className="t-small mt-3.5 opacity-70">
                  <Tokenized text={s.body} />
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
