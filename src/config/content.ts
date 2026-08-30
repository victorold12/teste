/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TEXTOS EDITÁVEIS — FAQ, transparência e etapas de ativação
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Os trechos que dependem de como você vai operar a oferta usam tokens:
 *
 *      {{ACTIVATION_METHOD}}    {{REGION_REQUIREMENTS}}   {{ACCOUNT_REQUIREMENTS}}
 *      {{SUPPORT_POLICY}}       {{DELIVERY_TIME}}         {{REFUND_POLICY}}
 *      {{PRICE}}                {{DURATION}}
 *
 *  Cada token é preenchido a partir de `offerConfig` (src/config/offer.ts).
 *  Enquanto o campo estiver vazio, a página mostra um marcador discreto de
 *  "a definir" em vez de inventar uma resposta.
 */

export type Faq = { q: string; a: string; group: "produto" | "oferta" | "uso" };

export const faq: Faq[] = [
  {
    group: "produto",
    q: "O que é o Google AI Pro?",
    a: "É o plano de assinatura de IA do Google. Ele reúne o app do Gemini com acesso ao Gemini 3.1 Pro, o Deep Research, o Flow para vídeo, o Gemini Notebook (o antigo NotebookLM), geração e edição de imagem com o Nano Banana Pro, as ferramentas de programação Antigravity e Jules, o Gemini dentro do Gmail e do Docs, e 5 TB de armazenamento no Drive, no Gmail e no Google Fotos.",
  },
  {
    group: "oferta",
    q: "O acesso dura mesmo {{DURATION}}?",
    a: "Sim, a oferta é de {{DURATION}} de acesso ao Google AI Pro. A forma de entrega e de contagem desse período segue o processo descrito em “Como funciona”: {{ACTIVATION_METHOD}}",
  },
  {
    group: "oferta",
    q: "Posso usar a minha própria conta Google?",
    a: "{{ACCOUNT_REQUIREMENTS}}",
  },
  {
    group: "oferta",
    q: "Como funciona a ativação?",
    a: "{{ACTIVATION_METHOD}}",
  },
  {
    group: "oferta",
    q: "Em quanto tempo eu recebo depois de pagar?",
    a: "{{DELIVERY_TIME}}",
  },
  {
    group: "produto",
    q: "O Flow está incluído? Consigo gerar vídeo?",
    a: "Sim. O Flow faz parte do Google AI Pro e usa o Veo 3.1 para gerar vídeo. A geração consome os créditos de IA mensais do plano — são 1.000 por mês, e o custo por vídeo muda conforme a qualidade escolhida. Os créditos são renovados a cada mês, não acumulam. A disponibilidade do Flow depende do país.",
  },
  {
    group: "produto",
    q: "E o NotebookLM?",
    a: "Continua incluído, com outro nome: em julho de 2026 o Google renomeou o NotebookLM para Gemini Notebook. É o mesmo produto, com os mesmos cadernos e Audio Overviews. No plano Pro você tem limites de fontes e de gerações bem acima da conta gratuita, e o Gemini 3.1 Pro dentro do Notebook é exclusivo de quem assina Pro ou Ultra.",
  },
  {
    group: "produto",
    q: "Dá para usar o Gemini para programar?",
    a: "Sim. A assinatura inclui o Antigravity, o ambiente de desenvolvimento agêntico do Google, com limites de uso maiores para assinantes Pro, e o Jules, um agente que executa tarefas de código de forma assíncrona. Vale registrar: o Gemini CLI foi descontinuado em junho de 2026 e deu lugar à CLI do Antigravity.",
  },
  {
    group: "produto",
    q: "Tem armazenamento incluído?",
    a: "Tem: 5 TB compartilhados entre Google Drive, Gmail e Google Fotos. Esse espaço era de 2 TB e foi ampliado pelo Google em 2026 sem mudança no preço do plano.",
  },
  {
    group: "uso",
    q: "Funciona no celular e no computador?",
    a: "Sim. O Gemini funciona no app para Android e iOS e no navegador. O Gemini Notebook, o Flow e o Antigravity são usados pelo navegador ou pelo aplicativo de desktop correspondente. Os recursos dentro do Gmail e do Docs aparecem nos próprios produtos.",
  },
  {
    group: "uso",
    q: "Existem limites de uso?",
    a: "Existem, e é importante ser claro sobre isso: o plano Pro dá limites bem maiores que a conta gratuita, não limites infinitos. A geração de vídeo e de imagem consome os 1.000 créditos de IA mensais, e cada ferramenta tem o seu próprio teto de uso. O Google pode ajustar esses limites a qualquer momento.",
  },
  {
    group: "uso",
    q: "Existe restrição de idade ou de região?",
    a: "Sim, nos dois casos. Os planos de IA do Google exigem 18 anos ou mais, e o Gemini dentro do Gmail e do Docs também. Os planos estão disponíveis em mais de 140 países, mas alguns recursos dependem do país e do idioma. Para esta oferta: {{REGION_REQUIREMENTS}}",
  },
  {
    group: "uso",
    q: "As ferramentas podem mudar durante os {{DURATION}}?",
    a: "Podem, e provavelmente vão. Quem define o que existe dentro do Google AI Pro é o Google: recursos entram, mudam de nome e saem — o NotebookLM virou Gemini Notebook e o Gemini CLI foi descontinuado, os dois em 2026. O que você contrata aqui é o acesso ao plano durante {{DURATION}}, com o conteúdo que o Google oferecer nesse período.",
  },
  {
    group: "oferta",
    q: "O que acontece depois dos {{DURATION}}?",
    a: "O acesso ao plano termina. As contas voltam ao nível gratuito do Google, e o armazenamento volta ao limite gratuito — se os seus arquivos ocuparem mais que isso, o Google aplica as regras dele para contas acima da cota. Vale planejar isso antes do fim do período. Renovação ou continuidade não estão incluídas nesta oferta.",
  },
  {
    group: "oferta",
    q: "Preciso informar a minha senha?",
    a: "{{ACCOUNT_REQUIREMENTS}}",
  },
  {
    group: "oferta",
    q: "Existe suporte?",
    a: "{{SUPPORT_POLICY}}",
  },
  {
    group: "oferta",
    q: "E se não der certo? Tem reembolso?",
    a: "{{REFUND_POLICY}}",
  },
  {
    group: "oferta",
    q: "Vocês são o Google?",
    a: "Não. Esta página é de um vendedor independente e não tem vínculo, patrocínio ou representação oficial do Google. Google, Gemini, Gemini Notebook, Flow, Veo e as demais marcas citadas pertencem ao Google LLC. O que vendemos é acesso ao plano, não o produto em si.",
  },
];

/** Etapas de "Como funciona". O texto de cada uma sai do offerConfig. */
export const steps = [
  {
    n: "01",
    title: "Você fecha a compra",
    body: "Pagamento por {{PAYMENT_METHODS}}. A confirmação chega no e-mail que você usar no checkout.",
  },
  {
    n: "02",
    title: "As instruções chegam até você",
    body: "{{DELIVERY_TIME}}",
  },
  {
    n: "03",
    title: "Você ativa o acesso",
    body: "{{ACTIVATION_METHOD}}",
  },
  {
    n: "04",
    title: "Os {{DURATION}} começam a valer",
    body: "A partir da ativação, você usa os recursos do Google AI Pro elegíveis na sua conta e na sua região, com os limites definidos pelo Google.",
  },
];

/** Blocos da seção de transparência. */
export const trustItems = [
  { label: "Duração", token: "{{DURATION}}" },
  { label: "Ativação", token: "{{ACTIVATION_METHOD}}" },
  { label: "Conta utilizada", token: "{{ACCOUNT_REQUIREMENTS}}" },
  { label: "Regiões elegíveis", token: "{{REGION_REQUIREMENTS}}" },
  { label: "Suporte", token: "{{SUPPORT_POLICY}}" },
  { label: "Reembolso", token: "{{REFUND_POLICY}}" },
];

export const disclaimer =
  "Google, Gemini, Gemini Notebook, NotebookLM, Flow, Veo, Google Drive, Gmail, Google Fotos e demais marcas mencionadas pertencem ao Google LLC e aos seus respectivos proprietários. Esta página é operada por um vendedor independente e não é um site oficial do Google, nem representa parceria, patrocínio ou revenda autorizada. Recursos, limites e disponibilidade do Google AI Pro são definidos pelo Google e podem mudar a qualquer momento.";
