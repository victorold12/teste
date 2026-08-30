import { showcases } from "@/config/showcases";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButton } from "@/components/ui/BuyButton";

const facts = [
  { k: "Modelo", v: "Veo 3.1" },
  { k: "Créditos", v: "1.000 / mês" },
  { k: "Renovação", v: "mensal" },
];

/**
 * FLOW — a seção de maior impacto visual da página.
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │  ONDE COLOCAR OS VÍDEOS DO FLOW                                 │
 * │  1. arquivos em  /public/showcase/flow/                         │
 * │  2. registre em  src/config/showcases.ts -> showcases.flow      │
 * │  O primeiro item vira o quadro principal; os demais, a tira.    │
 * └─────────────────────────────────────────────────────────────────┘
 */
export function FlowShowcase() {
  const media = showcases.flow;
  const hero = media[0];
  const strip = media.slice(1, 4);

  return (
    <section id="flow" className="on-ink section overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] opacity-65"
        style={{
          background: "radial-gradient(70% 55% at 30% 0%, rgba(190,70,60,0.16), transparent 70%)",
        }}
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="flex items-baseline gap-4 border-t border-white/15 pt-4">
              <span className="t-label opacity-65">03</span>
              <span className="t-label opacity-70">Google Flow</span>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="t-h2 mt-7 max-w-[18ch] text-balance">
                Cinema feito no navegador,{" "}
                <span className="text-bone-faint">plano a plano.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={110} className="lg:col-span-5">
            <p className="t-body max-w-[46ch] text-bone-muted">
              O Flow é a ferramenta de criação audiovisual do Google. Você descreve a
              cena, escolhe o enquadramento e o Veo 3.1 gera o clipe — que pode ser
              estendido e emendado no seguinte, até virar uma sequência.
            </p>
          </Reveal>
        </div>

        {/* Quadro principal */}
        <Reveal delay={80} className="mt-12 lg:mt-16">
          <div className="relative">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-3">
              <p className="t-label opacity-65">Quadro principal · 21:9</p>
              <p className="t-label opacity-65">Flow / Veo 3.1</p>
            </div>
            <MediaSlot
              item={hero}
              label="Demonstração do Flow"
              dropPath="/showcase/flow/"
              ratio="21/9"
              sizes="(max-width: 1024px) 100vw, 1360px"
              className="text-bone-text"
            />
          </div>
        </Reveal>

        {/* Tira de apoio */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 60}>
              <MediaSlot
                item={strip[i]}
                label={`Cena ${i + 1}`}
                dropPath="/showcase/flow/"
                ratio="16/9"
                sizes="(max-width: 640px) 100vw, 33vw"
                className="text-bone-text"
              />
            </Reveal>
          ))}
        </div>

        {/* Ficha técnica */}
        <div className="mt-12 grid gap-8 border-t border-white/12 pt-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <dl className="flex flex-wrap gap-x-10 gap-y-5">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="t-label text-bone-faint">{f.k}</dt>
                  <dd className="mt-1.5 font-display text-[1.15rem] font-semibold tracking-[-0.02em]">
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-5">
            <p className="t-small max-w-[52ch] text-bone-faint">
              A geração consome os créditos de IA do plano: modelos mais rápidos gastam
              menos por clipe, os de maior qualidade gastam mais. Os créditos são
              renovados todo mês e não acumulam. A disponibilidade do Flow depende do país.
            </p>
          </Reveal>

          <Reveal delay={110} className="lg:col-span-2 lg:justify-self-end">
            <BuyButton from="flow" variant="ghost" className="w-full lg:w-auto">
              Conhecer a oferta
            </BuyButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
