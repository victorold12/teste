/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO COMERCIAL DA OFERTA
 *  Este é o ÚNICO arquivo que precisa ser editado para alterar preço,
 *  checkout, WhatsApp, duração e informações de ativação.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Campos vazios ("") são tratados como "ainda não definido": a interface
 *  renderiza um estado de espera elegante em vez de texto quebrado.
 *  Nada aqui é inventado — preencha com os dados reais da sua operação.
 */

export const offerConfig = {
  // ── Produto ────────────────────────────────────────────────────────────────
  productName: "Google AI Pro",
  /** Aparece no header e no rodapé. Não é o nome do produto do Google. */
  brandName: "Acesso Pro",

  // ── Duração ────────────────────────────────────────────────────────────────
  duration: "18 meses",
  durationMonths: 18,

  // ── Preço ──────────────────────────────────────────────────────────────────
  /** Ex.: "R$ 497,00". Vazio => a página mostra "Sob consulta". */
  price: "",
  /** Preço "de" riscado. Só preencha se for um valor real e comprovável. */
  previousPrice: "",
  /** Ex.: "12x de R$ 49,70". Opcional. */
  installments: "",
  /** Ex.: "Pix, cartão ou boleto". Opcional. */
  paymentMethods: "",

  // ── Links ──────────────────────────────────────────────────────────────────
  /** URL do checkout. Vazio => os botões viram "Falar no WhatsApp" ou ficam inertes. */
  checkoutUrl: "",
  /** Ex.: "https://wa.me/55SEUNUMERO?text=Quero%20os%2018%20meses" */
  whatsappUrl: "",
  /** Canal de suporte pós-compra (link ou e-mail com mailto:). */
  supportUrl: "",
  /** E-mail comercial exibido no rodapé. */
  contactEmail: "",

  // ── Operação (usados nas seções "Como funciona", "Transparência" e FAQ) ─────
  /** Como o acesso é entregue e ativado, na prática. */
  activationMethod: "",
  /** Prazo de entrega das instruções após a confirmação do pagamento. */
  deliveryTime: "",
  /** Em quais países/regiões a oferta funciona. */
  regionRequirements: "",
  /** Qual conta Google é usada e o que o cliente precisa ter. */
  accountRequirements: "",
  /** Política de suporte durante os 18 meses. */
  supportPolicy: "",
  /** Política de reembolso/garantia. Só escreva o que você realmente cumpre. */
  refundPolicy: "",

  // ── Documentos legais ──────────────────────────────────────────────────────
  termsUrl: "",
  privacyUrl: "",

  // ── Identificação da empresa (rodapé) ──────────────────────────────────────
  companyName: "",
  companyDocument: "",
} as const;

export type OfferConfig = typeof offerConfig;

/** Preço público de lista do Google AI Pro no Brasil, usado na comparação de valor. */
export const referencePricing = {
  monthlyBRL: 96.99,
  label: "R$ 96,99/mês",
  /** Fonte pública citada na própria seção de comparação. */
  sourceNote: "Preço de lista do plano individual Google AI Pro no Brasil (mensal).",
  checkedOn: "agosto de 2026",
} as const;

/** R$ 1.745,82 — 18 × R$ 96,99. Calculado, nunca digitado à mão. */
export const referenceTotal = referencePricing.monthlyBRL * offerConfig.durationMonths;

export const isSet = (v: string) => v.trim().length > 0;
export const primaryHref = isSet(offerConfig.checkoutUrl)
  ? offerConfig.checkoutUrl
  : isSet(offerConfig.whatsappUrl)
    ? offerConfig.whatsappUrl
    : "";
