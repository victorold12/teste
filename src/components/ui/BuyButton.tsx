import { offerConfig, isSet, primaryHref } from "@/config/offer";
import { cx } from "@/lib/utils";

type Props = {
  children?: React.ReactNode;
  size?: "md" | "lg";
  variant?: "solid" | "ghost";
  className?: string;
  /** Identifica a origem do clique (útil para analytics depois). */
  from: string;
};

/**
 * Botão de compra. O destino vem do offerConfig, nesta ordem:
 * checkoutUrl -> whatsappUrl -> inerte (enquanto nada estiver configurado).
 */
export function BuyButton({
  children = "Quero meus 18 meses",
  size = "md",
  variant = "solid",
  className,
  from,
}: Props) {
  const classes = cx(
    "btn",
    size === "lg" && "btn-lg",
    variant === "ghost" && "btn-ghost",
    className,
  );

  if (!isSet(primaryHref)) {
    return (
      <span
        className={classes}
        aria-disabled="true"
        title="Configure checkoutUrl ou whatsappUrl em src/config/offer.ts"
      >
        {children}
      </span>
    );
  }

  const isWhatsapp = !isSet(offerConfig.checkoutUrl);

  return (
    <a
      href={primaryHref}
      data-cta={from}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {children}
      {isWhatsapp ? <span className="sr-only"> (abre o WhatsApp)</span> : null}
    </a>
  );
}

/** Preço formatado. Sem preço definido, a página não inventa um. */
export function PriceTag({ className }: { className?: string }) {
  if (!isSet(offerConfig.price)) {
    return <span className={className}>Sob consulta</span>;
  }
  return <span className={className}>{offerConfig.price}</span>;
}
