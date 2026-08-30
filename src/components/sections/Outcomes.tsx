import { outcomes, toolById } from "@/config/catalog";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButton } from "@/components/ui/BuyButton";

export function Outcomes() {
  return (
    <section id="ferramentas" className="section bg-bone-2">
      <div className="shell">
        <SectionHead
          index="02"
          eyebrow="O que muda na prática"
          title={
            <>
              Não compre pela lista de ferramentas.{" "}
              <span className="opacity-[0.55] sm:block">Compre pelo que elas fazem.</span>
            </>
          }
          align="wide"
        />

        <ol className="mt-14 border-t border-ink-text/14 lg:mt-16">
          {outcomes.map((o, i) => (
            <li key={o.id} className="border-b border-ink-text/14">
              <Reveal delay={i * 45}>
                <article className="grid gap-5 py-9 lg:grid-cols-12 lg:gap-8 lg:py-11">
                  <div className="flex items-baseline gap-4 lg:col-span-3 lg:block">
                    <span className="t-label opacity-65">{o.index}</span>
                    <h3 className="font-display text-[1.9rem] font-semibold leading-none tracking-[-0.03em] lg:mt-4 lg:text-[2.4rem]">
                      {o.verb}
                    </h3>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="t-h3 max-w-[24ch] text-balance">{o.headline}</p>
                    <p className="t-body mt-4 max-w-[54ch] opacity-70">{o.body}</p>
                  </div>

                  <ul className="flex flex-wrap content-start gap-2 lg:col-span-3 lg:justify-end">
                    {o.toolIds.map((id) => {
                      const tool = toolById(id);
                      if (!tool) return null;
                      return (
                        <li
                          key={id}
                          className="t-label rounded-[3px] border border-ink-text/20 px-2.5 py-1.5 opacity-65"
                        >
                          {tool.name}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="t-body max-w-[42ch] opacity-70">
              Tudo isso está no mesmo plano, pelos mesmos {" "}
              <span className="font-semibold opacity-100">18 meses</span>.
            </p>
            <BuyButton from="outcomes" className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
