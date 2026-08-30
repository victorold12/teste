"use client";

import { useEffect, useState } from "react";
import { offerConfig, isSet } from "@/config/offer";
import { BuyButton, PriceTag } from "@/components/ui/BuyButton";
import { cx } from "@/lib/utils";

/**
 * Barra de compra do mobile. Só aparece depois do hero e some quando a
 * pessoa chega na seção de compra — para não competir com o CTA principal.
 */
export function StickyBuy() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const end = document.getElementById("comprar");
    if (!hero || !end) return;

    let pastHero = false;
    let atEnd = false;
    const sync = () => setVisible(pastHero && !atEnd);

    const heroObs = new IntersectionObserver(
      ([e]) => {
        pastHero = !e.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    const endObs = new IntersectionObserver(
      ([e]) => {
        atEnd = e.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );

    heroObs.observe(hero);
    endObs.observe(end);
    return () => {
      heroObs.disconnect();
      endObs.disconnect();
    };
  }, []);

  return (
    // aside: é conteúdo complementar e precisa de um landmark próprio
    <aside
      aria-label="Compra rápida"
      className={cx(
        "on-ink no-grain fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-ink/95 backdrop-blur-md transition-transform duration-300 ease-[var(--ease-out-strong)] lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      // fora da tela: não deve receber foco de teclado
      inert={!visible}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="shell flex items-center justify-between gap-4 py-3">
        <div className="min-w-0">
          <p className="t-label truncate text-bone-faint">
            {offerConfig.productName} · {offerConfig.duration}
          </p>
          <p className="font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.02em]">
            <PriceTag />
            {isSet(offerConfig.installments) ? (
              <span className="t-small ml-2 font-sans font-normal text-bone-faint">
                {offerConfig.installments}
              </span>
            ) : null}
          </p>
        </div>
        <BuyButton from="sticky" className="shrink-0">
          Comprar
        </BuyButton>
      </div>
    </aside>
  );
}
