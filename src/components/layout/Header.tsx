"use client";

import { useEffect, useState } from "react";
import { offerConfig } from "@/config/offer";
import { BuyButton } from "@/components/ui/BuyButton";
import { cx } from "@/lib/utils";

const NAV = [
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#ferramentas", label: "Ferramentas" },
  { href: "#demonstracoes", label: "Demonstrações" },
  { href: "#oferta", label: "A oferta" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu aberto: trava o scroll do corpo e fecha no Esc.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cx(
        "on-ink no-grain fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="-my-2 flex items-center gap-2.5 py-2" aria-label="Início">
          <span className="grid grid-cols-2 gap-[2.5px]" aria-hidden>
            {["#4285f4", "#ea4335", "#fbbc05", "#34a853"].map((c) => (
              <span key={c} className="h-[5px] w-[5px] rounded-full" style={{ background: c }} />
            ))}
          </span>
          <span className="t-label text-bone-text">{offerConfig.brandName}</span>
        </a>

        <nav aria-label="Seções" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="t-label text-bone-muted transition-colors duration-200 hover:text-bone-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <BuyButton from="header" className="hidden text-[0.875rem] sm:inline-flex">
            Comprar
          </BuyButton>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={cx(
                  "absolute left-0 block h-px w-5 bg-bone-text transition-transform duration-300 ease-[var(--ease-out-strong)]",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cx(
                  "absolute left-0 block h-px w-5 bg-bone-text transition-transform duration-300 ease-[var(--ease-out-strong)]",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Painel mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-white/10 bg-ink lg:hidden"
      >
        <nav aria-label="Seções" className="shell flex flex-col py-3">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="t-h3 border-b border-white/8 py-4 text-bone-text last:border-0"
            >
              {item.label}
            </a>
          ))}
          <BuyButton from="menu-mobile" size="lg" className="mt-5 w-full">
            Quero meus 18 meses
          </BuyButton>
        </nav>
      </div>
    </header>
  );
}
