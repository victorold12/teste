/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CATÁLOGO DO PRODUTO — o que o Google AI Pro entrega
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Cada item carrega um `status` que define como a informação aparece na página.
 *  Isso existe por um motivo: nada aqui pode virar promessa comercial sem que a
 *  ressalva correta apareça junto. Não adicione item sem fonte.
 *
 *  Última verificação: agosto de 2026.
 *  Fontes consolidadas em README.md (seção "Fontes da pesquisa").
 */

export type ClaimStatus =
  /** Faz parte do plano Google AI Pro. */
  | "incluido"
  /** Existe no plano gratuito, mas o Pro dá limites maiores. */
  | "limites"
  /** Em lançamento / liberação gradual. */
  | "implantacao"
  /** Depende do país ou do idioma. */
  | "regiao"
  /** Exige 18 anos ou mais. */
  | "idade";

export const statusLabel: Record<ClaimStatus, string> = {
  incluido: "Incluído no plano",
  limites: "Limites ampliados no Pro",
  implantacao: "Em liberação gradual",
  regiao: "Varia por região",
  idade: "Requer 18+",
};

export type Tool = {
  id: string;
  name: string;
  /** Uma linha. O que é, sem adjetivo. */
  kind: string;
  /** O que a pessoa faz com isso. */
  summary: string;
  status: ClaimStatus[];
  /** Fatos verificados. Aparecem como especificação, não como promessa. */
  specs?: string[];
  accent: "blue" | "red" | "yellow" | "green";
};

/** Os produtos que formam o ecossistema — usados no hero e no mapa. */
export const tools: Tool[] = [
  {
    id: "gemini",
    name: "Gemini",
    kind: "Assistente e modelos",
    summary:
      "O app do Gemini com acesso ao Gemini 3.1 Pro e limites maiores do que na conta gratuita.",
    status: ["incluido", "limites"],
    specs: [
      "Gemini 3.1 Pro com limites de uso ampliados",
      "Canvas para escrever e editar documentos e código lado a lado",
      "Análise de arquivos, PDFs e documentos longos",
    ],
    accent: "blue",
  },
  {
    id: "deep-research",
    name: "Deep Research",
    kind: "Agente de pesquisa",
    summary:
      "O Gemini navega, cruza fontes e devolve um relatório com referências — a partir da sua pergunta ou dos seus arquivos.",
    status: ["incluido", "limites"],
    specs: [
      "Relatórios com fontes citadas",
      "Aceita seus próprios arquivos como base",
      "Resultado pode virar documento, gráfico ou material interativo no Canvas",
    ],
    accent: "green",
  },
  {
    id: "flow",
    name: "Flow",
    kind: "Criação audiovisual",
    summary:
      "A ferramenta de cinema com IA do Google, com o Veo 3.1 para gerar e encadear cenas.",
    status: ["incluido", "regiao"],
    specs: [
      "Geração de vídeo com Veo 3.1",
      "Consome os créditos de IA mensais do plano",
      "Clipes curtos que podem ser estendidos e encadeados em sequências",
    ],
    accent: "red",
  },
  {
    id: "notebook",
    name: "Gemini Notebook",
    kind: "Estudo e síntese",
    summary:
      "O antigo NotebookLM, renomeado em julho de 2026. Você joga as fontes dentro e conversa com elas.",
    status: ["incluido", "limites"],
    specs: [
      "Limites de fontes e de Audio Overviews bem acima da conta gratuita",
      "Gemini 3.1 Pro dentro do Notebook é exclusividade de Pro e Ultra",
      "Ambiente seguro de execução de código em liberação gradual",
    ],
    accent: "yellow",
  },
  {
    id: "images",
    name: "Nano Banana Pro",
    kind: "Imagem",
    summary:
      "O modelo de imagem do Gemini 3 Pro: gera e edita com texto legível e controle real sobre o resultado.",
    status: ["incluido", "limites"],
    specs: [
      "Saída em alta resolução, até 4K",
      "Edição precisa de imagens que já existem",
      "Mistura de múltiplas imagens de referência mantendo consistência",
    ],
    accent: "yellow",
  },
  {
    id: "coding",
    name: "Antigravity e Jules",
    kind: "Programação",
    summary:
      "O ambiente de desenvolvimento agêntico do Google e o agente que resolve tarefas de código em segundo plano.",
    status: ["incluido", "limites"],
    specs: [
      "Limites de uso maiores no Antigravity para assinantes Pro",
      "Jules trabalha de forma assíncrona em tarefas de código",
      "O Gemini CLI foi descontinuado em junho de 2026, substituído pela CLI do Antigravity",
    ],
    accent: "blue",
  },
  {
    id: "workspace",
    name: "Gemini no Workspace",
    kind: "Produtividade",
    summary:
      "O mesmo assistente dentro do Gmail, do Docs e das Planilhas — onde o trabalho já acontece.",
    status: ["incluido", "idade", "regiao"],
    specs: [
      "Escrever, revisar e resumir dentro do Gmail e do Docs",
      "Análise e fórmulas nas Planilhas",
      "Alguns recursos dependem do idioma e do país",
    ],
    accent: "green",
  },
  {
    id: "spark",
    name: "Gemini Spark",
    kind: "Agente pessoal",
    summary:
      "Agente que executa rotinas em segundo plano, sob sua autorização. Chegou ao Brasil em julho de 2026 para Pro e Ultra.",
    status: ["incluido", "implantacao", "regiao"],
    specs: [
      "Rotinas agendadas que rodam na nuvem, mesmo com o aparelho desligado",
      "Você escolhe a quais apps do ecossistema ele tem acesso",
      "Disponível para assinantes Pro e Ultra",
    ],
    accent: "red",
  },
  {
    id: "search",
    name: "Modo IA na Busca",
    kind: "Pesquisa",
    summary:
      "Acesso ampliado ao Gemini 3 Pro dentro do Modo IA da Busca do Google, incluindo o Deep Search.",
    status: ["incluido", "regiao"],
    accent: "blue",
  },
  {
    id: "storage",
    name: "5 TB de armazenamento",
    kind: "Drive, Gmail e Fotos",
    summary:
      "Espaço compartilhado entre os três serviços. Eram 2 TB até o Google triplicar o plano, sem mexer no preço.",
    status: ["incluido"],
    specs: [
      "5 TB divididos entre Google Drive, Gmail e Google Fotos",
      "Pode ser compartilhado com outras pessoas do grupo familiar",
    ],
    accent: "green",
  },
];

export const toolById = (id: string) => tools.find((t) => t.id === id);

/**
 * Benefícios agrupados por RESULTADO, não por ferramenta.
 * É assim que a pessoa decide a compra: pelo que ela vai conseguir fazer.
 */
export type Outcome = {
  id: string;
  verb: string;
  headline: string;
  body: string;
  toolIds: string[];
  index: string;
};

export const outcomes: Outcome[] = [
  {
    id: "criar",
    index: "01",
    verb: "Criar",
    headline: "Vídeo, imagem e material visual saindo da mesma assinatura.",
    body: "Cenas geradas no Flow com o Veo 3.1, imagens em até 4K com o Nano Banana Pro e edição de fotos que já existem — sem contratar três serviços separados para isso.",
    toolIds: ["flow", "images"],
  },
  {
    id: "pesquisar",
    index: "02",
    verb: "Pesquisar",
    headline: "De uma pergunta solta a um relatório com fontes.",
    body: "O Deep Research faz a varredura, cruza o que encontrou e entrega um documento referenciado. Você entra com a pergunta e com os seus próprios arquivos.",
    toolIds: ["deep-research", "search"],
  },
  {
    id: "estudar",
    index: "03",
    verb: "Estudar",
    headline: "Centenas de páginas viram algo que responde.",
    body: "No Gemini Notebook você reúne PDFs, artigos e anotações num só lugar e passa a conversar com esse material — com limites de fontes muito acima da conta gratuita.",
    toolIds: ["notebook"],
  },
  {
    id: "programar",
    index: "04",
    verb: "Programar",
    headline: "Um ambiente agêntico e um agente que trabalha sozinho.",
    body: "Antigravity para desenvolver com o modelo dentro do editor e Jules para delegar tarefas de código que rodam em segundo plano enquanto você faz outra coisa.",
    toolIds: ["coding"],
  },
  {
    id: "produzir",
    index: "05",
    verb: "Produzir",
    headline: "O assistente onde o trabalho já está.",
    body: "Gemini dentro do Gmail, do Docs e das Planilhas, mais o Spark executando rotinas que você agenda. Some 5 TB no Drive, no Gmail e no Fotos.",
    toolIds: ["workspace", "spark", "storage"],
  },
];
