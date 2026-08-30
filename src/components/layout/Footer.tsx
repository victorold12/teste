import { offerConfig, isSet } from "@/config/offer";
import { disclaimer } from "@/config/content";

const sections = [
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#ferramentas", label: "O que muda" },
  { href: "#flow", label: "Flow" },
  { href: "#gemini", label: "Gemini" },
  { href: "#notebook", label: "Gemini Notebook" },
  { href: "#demonstracoes", label: "Demonstrações" },
  { href: "#oferta", label: "Comparação" },
  { href: "#faq", label: "Perguntas" },
];

export function Footer() {
  const legal = [
    isSet(offerConfig.termsUrl) && { href: offerConfig.termsUrl, label: "Termos de uso" },
    isSet(offerConfig.privacyUrl) && {
      href: offerConfig.privacyUrl,
      label: "Política de privacidade",
    },
    isSet(offerConfig.supportUrl) && { href: offerConfig.supportUrl, label: "Suporte" },
    isSet(offerConfig.whatsappUrl) && { href: offerConfig.whatsappUrl, label: "WhatsApp" },
    isSet(offerConfig.contactEmail) && {
      href: `mailto:${offerConfig.contactEmail}`,
      label: offerConfig.contactEmail,
    },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="on-ink border-t border-white/10">
      <div className="shell py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="grid grid-cols-2 gap-[2.5px]" aria-hidden>
                {["#4285f4", "#ea4335", "#fbbc05", "#34a853"].map((c) => (
                  <span key={c} className="h-[5px] w-[5px] rounded-full" style={{ background: c }} />
                ))}
              </span>
              <span className="t-label">{offerConfig.brandName}</span>
            </div>
            <p className="t-small mt-5 max-w-[34ch] text-bone-muted">
              Acesso ao {offerConfig.productName} por {offerConfig.duration}, vendido por
              um operador independente.
            </p>
          </div>

          <nav aria-label="Seções da página" className="lg:col-span-4">
            <p className="t-label text-bone-faint">Nesta página</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {sections.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className="t-small inline-block py-1.5 text-bone-muted transition-colors duration-200 hover:text-bone-text"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="t-label text-bone-faint">Contato e documentos</p>
            {legal.length ? (
              <ul className="mt-5 space-y-2.5">
                {legal.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="t-small inline-block py-1.5 text-bone-muted transition-colors duration-200 hover:text-bone-text"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="t-small mt-5 max-w-[32ch] text-bone-faint">
                Termos, política de privacidade e canais de contato são configurados em{" "}
                <code className="font-mono text-[0.72rem]">src/config/offer.ts</code>.
              </p>
            )}

            {isSet(offerConfig.companyName) ? (
              <p className="t-small mt-6 text-bone-faint">
                {offerConfig.companyName}
                {isSet(offerConfig.companyDocument) ? ` · ${offerConfig.companyDocument}` : ""}
              </p>
            ) : null}
          </div>
        </div>

        <p className="t-small mt-14 max-w-[84ch] border-t border-white/10 pt-8 text-bone-faint">
          {disclaimer}
        </p>
      </div>
    </footer>
  );
}
