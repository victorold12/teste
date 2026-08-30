import { showcases } from "@/config/showcases";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

const SOURCES = ["PDF", "Artigo", "Aula", "Planilha", "Anotações"];

const uses = [
  {
    t: "Estudar sem reler tudo",
    d: "Você joga o material inteiro dentro do caderno e passa a perguntar. As respostas vêm com a citação da fonte, então dá para conferir.",
  },
  {
    t: "Sintetizar muitas fontes",
    d: "No plano Pro o limite de fontes por caderno é muito maior que o da conta gratuita — cabe uma disciplina inteira, não um capítulo.",
  },
  {
    t: "Ouvir em vez de ler",
    d: "Os Audio Overviews transformam o material em uma conversa que dá para escutar no trajeto. O Pro libera bem mais gerações por dia.",
  },
  {
    t: "Rodar código no caderno",
    d: "Um ambiente seguro de execução dentro do próprio caderno, em liberação gradual — primeiro no Ultra, depois no Pro.",
  },
];

export function NotebookSection() {
  return (
    <section id="notebook" className="section bg-bone-2">
      <div className="shell">
        <SectionHead
          index="05"
          eyebrow="Gemini Notebook · antigo NotebookLM"
          title={
            <>
              Material demais para ler.{" "}
              <span className="opacity-[0.55]">Tempo de menos para procurar.</span>
            </>
          }
          lede="Em julho de 2026 o Google renomeou o NotebookLM para Gemini Notebook. É o mesmo produto: você reúne as fontes num caderno e conversa com elas — com as respostas apontando de volta para o trecho de origem."
          align="wide"
        />

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Fontes -> resposta */}
          <Reveal className="lg:col-span-5">
            <div className="relative select-none" aria-hidden>
              <div className="space-y-2.5">
                {SOURCES.map((s, i) => (
                  <div
                    key={s}
                    className="flex items-center justify-between border border-ink-text/18 bg-bone/60 px-4 py-3"
                    style={{ marginLeft: `${i * 12}px`, width: `calc(100% - ${i * 12}px)` }}
                  >
                    <span className="t-label opacity-65">{s}</span>
                    <span className="flex gap-1">
                      {[0, 1, 2].map((n) => (
                        <span key={n} className="h-px w-6 bg-ink-text/25" />
                      ))}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-ink-text/18 pt-6">
                <span className="h-1.5 w-1.5 rounded-full bg-mark-yellow" />
                <span className="t-label opacity-70">Uma resposta com a fonte citada</span>
              </div>
            </div>
            <p className="sr-only">
              Diagrama: várias fontes reunidas em um caderno resultam em respostas com
              citação de origem.
            </p>
          </Reveal>

          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {uses.map((u, i) => (
              <Reveal key={u.t} delay={i * 50}>
                <dt className="t-h3 text-[1.1rem] sm:text-[1.2rem]">{u.t}</dt>
                <dd className="t-small mt-2.5 max-w-[38ch] opacity-70">{u.d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* A demonstração ocupa a largura inteira: é o que o visitante quer ver. */}
        <Reveal delay={80}>
          <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-4 border-b border-ink-text/14 pb-3">
                <p className="t-label opacity-65">Demonstração</p>
                {/* ONDE COLOCAR: /public/showcase/notebooklm/ */}
                <p className="t-label opacity-65">Caderno · Audio Overview</p>
              </div>
              <MediaSlot
                item={showcases.notebooklm[0]}
                label="Demonstração do Gemini Notebook"
                dropPath="/showcase/notebooklm/"
                ratio="16/9"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="text-ink-text"
              />
            </div>

            <div className="lg:col-span-4 lg:pt-12">
              <p className="t-body max-w-[34ch] opacity-70">
                O caderno guarda as fontes; a conversa acontece em cima delas. É a
                diferença entre perguntar para um assistente genérico e perguntar
                para o seu próprio material.
              </p>
              <dl className="mt-8 space-y-4 border-t border-ink-text/16 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="t-label shrink-0 opacity-65">Fontes por caderno</dt>
                  <dd className="t-small text-right">muito acima do gratuito</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="t-label shrink-0 opacity-65">Modelo</dt>
                  <dd className="t-small text-right">Gemini 3.1 Pro, só no Pro e no Ultra</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
