import { offerConfig } from "@/config/offer";
import { Reveal } from "@/components/ui/Reveal";

const months = offerConfig.durationMonths;
/** Média de dias por mês do calendário gregoriano — evita número redondo inventado. */
const days = Math.round(months * 30.4375);
const weeks = Math.round(days / 7);

const derived = [
  { v: `≈ ${days}`, k: "dias de acesso" },
  { v: `≈ ${weeks}`, k: "semanas" },
  { v: `${months}×`, k: "renovações de 1.000 créditos" },
  { v: "1 ano e meio", k: "de plano ativo" },
];

export function Duration() {
  return (
    <section className="section-tight bg-bone">
      <div className="shell">
        <div className="grid items-center gap-10 border-y border-ink-text/14 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <Reveal className="lg:col-span-5">
            <p className="t-label opacity-65">A duração</p>
            <p className="mt-4 flex items-baseline gap-4">
              <span className="font-display text-[7rem] font-semibold leading-[0.8] tracking-[-0.05em] sm:text-[9rem]">
                18
              </span>
              <span className="font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.6rem]">
                meses
              </span>
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <p className="t-lead max-w-[46ch] opacity-75">
                Dezoito meses é tempo de terminar um curso, lançar um produto, escrever
                uma tese. Não é um teste de sete dias — é o período em que a ferramenta
                deixa de ser novidade e vira método.
              </p>
            </Reveal>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-ink-text/14 pt-8 sm:grid-cols-4">
              {derived.map((d, i) => (
                <Reveal key={d.k} delay={i * 45}>
                  <dt className="font-display text-[1.6rem] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                    {d.v}
                  </dt>
                  <dd className="t-small mt-2 opacity-70">{d.k}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
