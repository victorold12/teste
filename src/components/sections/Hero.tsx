import { offerConfig, isSet } from "@/config/offer";
import { tools } from "@/config/catalog";
import { BuyButton, PriceTag } from "@/components/ui/BuyButton";
import { OrbitPanel } from "@/components/ui/OrbitPanel";
import { Reveal } from "@/components/ui/Reveal";

const specs = [
  { k: "Duração", v: offerConfig.duration, sub: "≈ 548 dias de acesso" },
  { k: "Investimento", v: null, sub: offerConfig.installments || "à vista ou parcelado" },
  { k: "Inclui", v: `${tools.length} frentes`, sub: "do ecossistema Google" },
];

export function Hero() {
  return (
    <section id="top" className="on-ink overflow-hidden">
      {/* Luz fria vinda do alto. Sem gradiente colorido, sem glow roxo. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[76vh] opacity-80"
        style={{
          background:
            "radial-gradient(86% 60% at 66% -10%, rgba(86,126,214,0.22), transparent 66%)",
        }}
      />

      <div className="shell relative pb-16 pt-[7rem] sm:pb-20 sm:pt-[8rem] lg:pb-24 lg:pt-[8.5rem]">
        <Reveal className="flex items-center gap-3">
          <span className="grid grid-cols-2 gap-[2.5px]" aria-hidden>
            {["#4285f4", "#ea4335", "#fbbc05", "#34a853"].map((c) => (
              <span key={c} className="h-1 w-1 rounded-full" style={{ background: c }} />
            ))}
          </span>
          <p className="t-label text-bone-muted">
            Google AI Pro · Acesso por {offerConfig.duration}
          </p>
        </Reveal>

        {/* O título rompe a coluna de texto e avança sobre a área do painel. */}
        <Reveal delay={70}>
          <h1 className="t-display mt-6 max-w-[16ch] text-balance sm:mt-7 lg:max-w-[min(78%,58rem)]">
            Não é só o Gemini.
            <br />É o Google AI Pro inteiro,{" "}
            <span className="t-accent">por dezoito meses.</span>
          </h1>
        </Reveal>

        <div className="mt-9 grid gap-12 lg:mt-11 lg:grid-cols-12 lg:gap-8">
          {/* ── Oferta ──────────────────────────────────────────────────── */}
          <div className="lg:col-span-6 xl:col-span-5">
            <Reveal delay={130}>
              <p className="t-lead max-w-[48ch] text-bone-muted">
                Pesquisa com fontes citadas, vídeo no Flow, imagem em 4K, documentos
                longos que viram respostas, programação agêntica e 5 TB no Drive.
                Tudo em um plano só, na sua conta.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <BuyButton from="hero" size="lg" className="w-full sm:w-auto">
                  Quero meus {offerConfig.duration}
                </BuyButton>
                <a href="#ecossistema" className="btn btn-lg btn-ghost w-full sm:w-auto">
                  Ver tudo que está incluído
                </a>
              </div>
            </Reveal>

            <Reveal delay={230}>
              <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-white/12 pt-7 min-[400px]:grid-cols-2 sm:grid-cols-3">
                {specs.map((s) => (
                  <div key={s.k}>
                    <dt className="t-label text-bone-faint">{s.k}</dt>
                    <dd className="mt-2 font-display text-[1.3rem] font-semibold leading-none tracking-[-0.02em]">
                      {s.v ?? <PriceTag />}
                    </dd>
                    <dd className="t-small mt-1.5 text-bone-faint">{s.sub}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={280}>
              <p className="t-small mt-7 max-w-[46ch] text-bone-faint">
                Vendedor independente, sem vínculo oficial com o Google.
                {isSet(offerConfig.accountRequirements)
                  ? ` ${offerConfig.accountRequirements}`
                  : " As condições de conta e ativação estão descritas na seção Transparência."}
              </p>
            </Reveal>
          </div>

          {/* ── Painel ──────────────────────────────────────────────────── */}
          <Reveal
            delay={200}
            className="lg:col-span-6 lg:col-start-7 lg:-mt-32 xl:-mt-44"
          >
            {/* Sobe para dentro do vão que a terceira linha do título deixa. */}
            <div className="mx-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-[29rem] lg:translate-x-2 xl:max-w-[31rem]">
              <OrbitPanel className="text-bone-text" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
