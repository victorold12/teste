import { referencePricing, referenceTotal, offerConfig, isSet } from "@/config/offer";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButton, PriceTag } from "@/components/ui/BuyButton";
import { brl } from "@/lib/utils";

const rows = [
  {
    k: "Pesquisa",
    without: "Os limites da conta gratuita, sem relatório aprofundado.",
    with: "Deep Research com limites ampliados e relatórios referenciados.",
  },
  {
    k: "Vídeo",
    without: "Um serviço de geração contratado à parte.",
    with: "Flow com o Veo 3.1, usando os créditos mensais do plano.",
  },
  {
    k: "Imagem",
    without: "Poucas gerações antes de esbarrar no limite.",
    with: "Nano Banana Pro com limites maiores e saída em até 4K.",
  },
  {
    k: "Estudo",
    without: "Caderno limitado a poucas fontes e poucos áudios por dia.",
    with: "Gemini Notebook com limites de fontes e de gerações bem maiores.",
  },
  {
    k: "Programação",
    without: "Assinatura separada para uma ferramenta de código com IA.",
    with: "Antigravity com limites maiores e Jules no mesmo plano.",
  },
  {
    k: "Armazenamento",
    without: "15 GB gratuitos divididos entre Drive, Gmail e Fotos.",
    with: "5 TB no mesmo trio de serviços.",
  },
  {
    k: "Gestão",
    without: "Várias contas, várias cobranças, vários logins.",
    with: "Um plano, uma conta Google, um período definido.",
  },
];

export function ValueComparison() {
  return (
    <section id="oferta" className="section bg-bone-2">
      <div className="shell">
        <SectionHead
          index="07"
          eyebrow="Comparação de valor"
          title={
            <>
              O que muda quando o plano{" "}
              <span className="opacity-[0.55]">está ligado.</span>
            </>
          }
          align="wide"
        />

        {/* Tabela real, com cabeçalho fixo de leitura */}
        <div className="mt-12 lg:mt-14">
          <div className="hidden grid-cols-12 gap-8 border-b border-ink-text/25 pb-3 lg:grid">
            <p className="t-label col-span-2 opacity-65">Frente</p>
            <p className="t-label col-span-5 opacity-65">Sem o plano</p>
            <p className="t-label col-span-5 opacity-70">Com o Google AI Pro</p>
          </div>

          <dl>
            {rows.map((r, i) => (
              <Reveal
                key={r.k}
                delay={i * 35}
                className="grid grid-cols-1 gap-2 border-b border-ink-text/14 py-6 lg:grid-cols-12 lg:gap-8"
              >
                  <dt className="t-label col-span-2 pt-1 opacity-70 lg:opacity-65">{r.k}</dt>
                  <dd className="t-small col-span-5 flex gap-3 opacity-65">
                    <span aria-hidden className="mt-[0.62em] h-px w-3 shrink-0 bg-current" />
                    {r.without}
                  </dd>
                  <dd className="t-small col-span-5 flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-mark-green"
                    />
                    {r.with}
                  </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Âncora de preço: dado público, não estimativa. */}
        <Reveal delay={60}>
          <div className="mt-12 grid gap-8 border border-ink-text/20 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="t-label opacity-65">Referência pública</p>
              <p className="t-h3 mt-3 max-w-[30ch] text-balance">
                Assinando direto do Google, {offerConfig.duration} do mesmo plano custam{" "}
                <span className="tabular-nums">{brl(referenceTotal)}</span>.
              </p>
              <p className="t-small mt-4 max-w-[54ch] opacity-70">
                {referencePricing.label} × {offerConfig.durationMonths} meses.{" "}
                {referencePricing.sourceNote} Valor verificado em {referencePricing.checkedOn} e
                sujeito a alteração pelo Google.
              </p>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end lg:text-right">
              <p className="t-label opacity-65">Nesta oferta</p>
              <p className="mt-3 font-display text-[2.4rem] font-semibold leading-none tracking-[-0.035em]">
                <PriceTag />
              </p>
              {isSet(offerConfig.installments) ? (
                <p className="t-small mt-2 opacity-70">{offerConfig.installments}</p>
              ) : null}
              <BuyButton from="comparison" size="lg" className="mt-6 w-full lg:w-auto" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
