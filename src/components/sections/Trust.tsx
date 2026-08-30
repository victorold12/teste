import { trustItems, disclaimer } from "@/config/content";
import { offerConfig, isSet } from "@/config/offer";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Tokenized } from "@/components/ui/Tokenized";

export function Trust() {
  return (
    <section id="transparencia" className="section bg-bone-2">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              index="09"
              eyebrow="Transparência"
              title={
                <>
                  O que você precisa saber{" "}
                  <span className="opacity-[0.55]">antes de comprar.</span>
                </>
              }
            />
            <Reveal delay={140}>
              <p className="t-small mt-8 max-w-[46ch] opacity-65">
                Esta é uma página de vendedor independente. Não somos o Google, não somos
                parceiros oficiais e não representamos a empresa. O que está sendo vendido
                é acesso ao plano — o produto, os recursos e os limites são definidos pelo
                Google e podem mudar durante o período.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <dl className="border-t border-ink-text/16">
              {trustItems.map((item, i) => (
                <Reveal
                  key={item.label}
                  delay={i * 40}
                  className="grid gap-1.5 border-b border-ink-text/16 py-5 sm:grid-cols-3 sm:gap-6"
                >
                    <dt className="t-label pt-0.5 opacity-65">{item.label}</dt>
                    <dd className="t-small sm:col-span-2">
                      <Tokenized text={item.token} />
                    </dd>
                </Reveal>
              ))}

              <Reveal
                delay={260}
                className="grid gap-1.5 border-b border-ink-text/16 py-5 sm:grid-cols-3 sm:gap-6"
              >
                  <dt className="t-label pt-0.5 opacity-65">Idade mínima</dt>
                  <dd className="t-small sm:col-span-2">
                    Os planos de IA do Google exigem 18 anos ou mais. O Gemini dentro do
                    Gmail e do Docs segue a mesma regra.
                  </dd>
              </Reveal>

              <Reveal
                delay={300}
                className="grid gap-1.5 border-b border-ink-text/16 py-5 sm:grid-cols-3 sm:gap-6"
              >
                  <dt className="t-label pt-0.5 opacity-65">Limites de uso</dt>
                  <dd className="t-small sm:col-span-2">
                    O plano dá limites maiores que a conta gratuita, não uso ilimitado.
                    Vídeo e imagem consomem os créditos mensais, que são renovados a cada
                    mês e não acumulam.
                  </dd>
              </Reveal>
            </dl>

            {isSet(offerConfig.supportUrl) ? (
              <Reveal delay={340}>
                <a href={offerConfig.supportUrl} className="btn btn-ghost mt-8">
                  Falar com o suporte
                </a>
              </Reveal>
            ) : null}

            <Reveal delay={360}>
              <p className="t-small mt-9 max-w-[70ch] opacity-70">{disclaimer}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
