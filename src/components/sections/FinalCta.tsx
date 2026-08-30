import { offerConfig, isSet } from "@/config/offer";
import { BuyButton, PriceTag } from "@/components/ui/BuyButton";
import { Reveal } from "@/components/ui/Reveal";
import { Tokenized } from "@/components/ui/Tokenized";

export function FinalCta() {
  return (
    <section id="comprar" className="on-ink section overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[60vh] opacity-70"
        style={{
          background: "radial-gradient(70% 70% at 50% 110%, rgba(86,126,214,0.20), transparent 68%)",
        }}
      />

      <div className="shell relative">
        <Reveal className="flex items-baseline gap-4 border-t border-white/15 pt-4">
          <span className="t-label opacity-65">11</span>
          <span className="t-label opacity-70">Garantir o acesso</span>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <h2 className="t-h2 max-w-[16ch] text-balance">
                Dezoito meses com o ecossistema{" "}
                <span className="t-accent text-bone-muted">ligado no máximo.</span>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="t-lead mt-7 max-w-[48ch] text-bone-muted">
                Gemini, Deep Research, Flow, Gemini Notebook, Nano Banana Pro, Antigravity,
                Jules, o assistente dentro do Gmail e do Docs e 5 TB de armazenamento.
                Um plano, um período, uma conta.
              </p>
            </Reveal>
          </div>

          <Reveal delay={90} className="lg:col-span-5">
            <div className="border border-white/15 p-7 sm:p-8">
              <dl className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/12 pb-5">
                  <dt className="t-label shrink-0 text-bone-faint">Duração</dt>
                  <dd className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                    {offerConfig.duration}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="t-label shrink-0 text-bone-faint">Investimento</dt>
                  <dd className="text-right">
                    {isSet(offerConfig.previousPrice) ? (
                      <span className="t-small mr-2 text-bone-faint line-through">
                        {offerConfig.previousPrice}
                      </span>
                    ) : null}
                    <span className="font-display text-[1.5rem] font-semibold leading-none tracking-[-0.03em] min-[380px]:text-[1.85rem]">
                      <PriceTag />
                    </span>
                  </dd>
                </div>
                {isSet(offerConfig.installments) ? (
                  <p className="t-small text-right text-bone-muted">{offerConfig.installments}</p>
                ) : null}
              </dl>

              <BuyButton from="final" size="lg" className="mt-7 w-full" />

              {isSet(offerConfig.whatsappUrl) && isSet(offerConfig.checkoutUrl) ? (
                <a
                  href={offerConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost mt-3 w-full"
                >
                  Tirar uma dúvida antes
                </a>
              ) : null}

              <p className="t-small mt-6 text-bone-faint">
                <Tokenized text="Entrega: {{DELIVERY_TIME}}" />
              </p>
              <p className="t-small mt-2 text-bone-faint">
                <Tokenized text="Ativação: {{ACTIVATION_METHOD}}" />
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
