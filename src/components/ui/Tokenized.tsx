import { offerConfig } from "@/config/offer";

/** Tokens {{...}} -> valores de offerConfig. Fonte única de verdade. */
const TOKENS: Record<string, string> = {
  ACTIVATION_METHOD: offerConfig.activationMethod,
  REGION_REQUIREMENTS: offerConfig.regionRequirements,
  ACCOUNT_REQUIREMENTS: offerConfig.accountRequirements,
  SUPPORT_POLICY: offerConfig.supportPolicy,
  DELIVERY_TIME: offerConfig.deliveryTime,
  REFUND_POLICY: offerConfig.refundPolicy,
  PAYMENT_METHODS: offerConfig.paymentMethods,
  PRICE: offerConfig.price,
  DURATION: offerConfig.duration,
};

/** Rótulo humano para o marcador de campo pendente. */
const PENDING_LABEL: Record<string, string> = {
  ACTIVATION_METHOD: "método de ativação",
  REGION_REQUIREMENTS: "regiões elegíveis",
  ACCOUNT_REQUIREMENTS: "requisitos de conta",
  SUPPORT_POLICY: "política de suporte",
  DELIVERY_TIME: "prazo de entrega",
  REFUND_POLICY: "política de reembolso",
  PAYMENT_METHODS: "formas de pagamento",
  PRICE: "preço",
  DURATION: "duração",
};

/**
 * Marcador de campo ainda não definido.
 * Precisa ser discreto na página e óbvio para quem edita o projeto.
 */
function Pending({ name }: { name: string }) {
  return (
    <span
      // sem opacidade própria: ela multiplicaria com a do parágrafo e derrubaria
      // o contraste. O tracejado já basta para diferenciar o campo pendente.
      className="t-label inline-flex translate-y-[-1px] items-center gap-1.5 rounded-[3px] border border-dashed border-current/45 px-1.5 py-0.5 align-middle"
      title={`Preencha "${name}" em src/config/offer.ts`}
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
      a definir
    </span>
  );
}

/** Renderiza um texto trocando os tokens pelos valores reais. */
export function Tokenized({ text }: { text: string }) {
  const parts = text.split(/(\{\{[A-Z_]+\}\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = /^\{\{([A-Z_]+)\}\}$/.exec(part);
        if (!match) return part;
        const key = match[1];
        const value = TOKENS[key];
        if (value && value.trim()) return value;
        return <Pending key={i} name={PENDING_LABEL[key] ?? key} />;
      })}
    </>
  );
}

/** Versão em string pura, para atributos (alt, title, aria-label). */
export const tokenizedText = (text: string) =>
  text.replace(/\{\{([A-Z_]+)\}\}/g, (_, key: string) => TOKENS[key]?.trim() || "a definir");
