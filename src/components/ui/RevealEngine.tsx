"use client";

import { useEffect } from "react";

/**
 * Revelação no scroll para toda a página, com um único IntersectionObserver.
 *
 * O ponto delicado: se a pessoa rola rápido (roda do mouse, arrastar a barra,
 * teclas Home/End), um elemento pode atravessar a viewport inteira entre dois
 * frames. O observer não cruza nenhum limiar e o elemento ficaria invisível
 * para sempre. Conteúdo que some é muito pior que conteúdo sem animação.
 *
 * Por isso há duas redes de proteção:
 *  1. qualquer notificação do observer revela o que já passou do topo;
 *  2. uma varredura curta quando o scroll para, para pegar os que escaparam.
 */
export function RevealEngine() {
  useEffect(() => {
    const pending = new Set(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"),
    );
    if (!pending.size) return;

    const show = (el: HTMLElement) => {
      el.setAttribute("data-shown", "true");
      pending.delete(el);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      pending.forEach(show);
      return;
    }

    /** Revela tudo que já entrou na viewport ou que ficou para trás. */
    const sweep = () => {
      const limit = window.innerHeight * 0.92;
      for (const el of Array.from(pending)) {
        if (el.getBoundingClientRect().top < limit) {
          observer.unobserve(el);
          show(el);
        }
      }
      if (!pending.size) teardown();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // entrou na tela, ou já passou por ela durante um scroll rápido
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            observer.unobserve(el);
            show(el);
          }
        }
        if (!pending.size) teardown();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    let timer: number | undefined;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(sweep, 140);
    };

    const teardown = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(timer);
    };

    sweep();
    pending.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return teardown;
  }, []);

  return null;
}
