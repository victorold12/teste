import { Reveal } from "./Reveal";
import { cx } from "@/lib/utils";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  className?: string;
  align?: "start" | "wide";
};

/**
 * Cabeçalho de seção: índice em mono, régua fina, título em display.
 * A régua é o que dá o tom de "ficha técnica" à página inteira.
 */
export function SectionHead({ index, eyebrow, title, lede, className, align = "start" }: Props) {
  return (
    <header className={cx("relative", className)}>
      <Reveal className="mb-7 flex items-baseline gap-4 border-t border-current/15 pt-4 sm:mb-9">
        <span className="t-label opacity-65">{index}</span>
        <span className="t-label opacity-70">{eyebrow}</span>
      </Reveal>
      <Reveal delay={60}>
        <h2 className={cx("t-h2 text-balance", align === "start" ? "max-w-[19ch]" : "max-w-[26ch]")}>
          {title}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={120}>
          <p className="t-lead mt-6 max-w-[52ch] opacity-70">{lede}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
