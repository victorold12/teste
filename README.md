# Google AI Pro — página de vendas (18 meses)

Landing page comercial para a oferta de **18 meses de acesso ao Google AI Pro**.
Construída para produção: sem dados inventados, sem prova social falsa e com
toda a informação comercial centralizada em um único arquivo de configuração.

---

## 1. Stack

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, React 19) | Página estática, boa base de SEO/metadata, `next/font` com fontes auto-hospedadas |
| Linguagem | **TypeScript** | O catálogo de produto e a configuração da oferta são tipados |
| Estilo | **Tailwind CSS v4** + design tokens em `globals.css` | Tokens no `@theme`, classes de componente em `@layer components` |
| Animação | **CSS puro + um IntersectionObserver** | Nenhuma biblioteca de animação. Tudo em `transform`/`opacity`, fora da main thread |
| Ícones/arte | **SVG inline** feito para o projeto | Sem pacote de ícones genérico |

Zero dependências de runtime além de React e Next.

**Medições da build atual** (produção, 1440×900): FCP ~136 ms · CLS **0** ·
13 requisições · ~115 KB transferidos (quase tudo fonte) · 0 violações do axe-core.

---

## 2. Skills usadas

| Skill | Uso |
| --- | --- |
| `frontend-design` | Definiu o método: escolher uma direção de arte e executá-la até o fim, fugindo do template SaaS genérico. Daí vieram a paleta papel/tinta, a tipografia em quatro famílias e a composição assimétrica do hero |
| `emil-design-eng` | Regras de movimento: curvas próprias em vez das nativas, `ease-out` na entrada, tudo abaixo de 300 ms na interface, `scale(0.975)` no `:active`, hover só atrás de `@media (hover: hover)`, `prefers-reduced-motion` respeitado |
| `conversion-copywriting` | Hierarquia de mensagem (o que é → o que muda → prova → oferta → objeções), copy em benefício e não em recurso, CTA em primeira pessoa, FAQ escrita a partir de objeções reais |

**`website-cloner` foi deliberadamente descartada.** A skill serve para replicar
um site existente; a pauta aqui era o oposto — identidade própria, sem copiar
propriedade visual de terceiros.

---

## 3. Fontes da pesquisa

Pesquisa feita antes de qualquer linha de código, em **agosto de 2026**. O que
não pôde ser confirmado não virou copy.

- [Google One — planos com IA](https://one.google.com/about/google-ai-plans/) — composição dos planos
- [Gemini — assinaturas Pro e Ultra](https://gemini.google/subscriptions/) — Gemini 3.1 Pro, Deep Research, Flow
- [Ajuda do Google One — benefícios do Google AI Pro (pt-BR)](https://support.google.com/googleone/answer/14534406?hl=pt-BR) — benefícios oficiais
- [Ajuda do Google One — restrições dos benefícios](https://support.google.com/googleone/answer/16105039?hl=pt-BR) — idade mínima e disponibilidade
- [Blog do Google — NotebookLM agora é Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) — renomeação de julho/2026
- [Blog do Google — Gemini 3.1 Pro](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/) — modelo e limites por plano
- [Blog do Google — Nano Banana Pro](https://blog.google/innovation-and-ai/products/nano-banana-pro/) — imagem em até 4K
- [Tecnoblog — One AI Pro passa a 5 TB sem mudar de preço](https://tecnoblog.net/noticias/google-surpreende-ao-aumentar-espaco-e-manter-preco-do-one-ai-pro/) — 2 TB → 5 TB e preço BR
- [Canaltech — Google AI Pro triplica o armazenamento](https://canaltech.com.br/inteligencia-artificial/google-ai-pro-triplica-espaco-de-armazenamento-sem-aumentar-o-preco/) — confirmação do mesmo ponto
- [9to5Google — Gemini Spark para assinantes AI Pro](https://9to5google.com/2026/07/23/gemini-spark-google-ai-pro-us/) e [Poder360 — Spark no Brasil](https://www.poder360.com.br/poder-tech/google-lanca-o-gemini-spark-agente-de-ia-que-funciona-24h-por-dia/) — agente incluído no Pro
- [Antigravity — planos](https://antigravity.google/pricing/) — limites maiores para assinantes Pro

### O que ficou de fora, de propósito

- **YouTube Premium Lite** — aparece em material do Google sobre o plano, mas foi
  excluído desta oferta a pedido. Não há uma única menção no site.
- **Google Home Premium** — não foi possível confirmar para o Brasil.
- **Gemini CLI** — **descontinuado em junho de 2026**, substituído pela CLI do
  Antigravity. Aparece no site apenas como nota histórica, nunca como benefício.

### Como as ressalvas viajam junto com o benefício

`src/config/catalog.ts` obriga cada item a declarar um `status`, e ele é
renderizado na interface como etiqueta:

`incluido` · `limites` (só ampliados no Pro) · `implantacao` (liberação gradual) ·
`regiao` · `idade` (18+)

Nenhum benefício entra no site sem essa marcação.

---

## 4. Onde mudar as informações comerciais

**Um arquivo só: [`src/config/offer.ts`](src/config/offer.ts).**

```ts
export const offerConfig = {
  price: "",           // preço  →  "R$ 497,00"
  previousPrice: "",   // preço "de" riscado (só se for real)
  installments: "",    // "12x de R$ 49,70"
  checkoutUrl: "",     // link do checkout
  whatsappUrl: "",     // "https://wa.me/55DDDNUMERO?text=..."
  duration: "18 meses",
  durationMonths: 18,  // usado no cálculo de dias/semanas e da comparação
  // ...
}
```

Comportamento enquanto os campos estão vazios:

| Campo vazio | O que a página faz |
| --- | --- |
| `price` | mostra “Sob consulta” — nunca inventa um valor |
| `checkoutUrl` | os botões caem para `whatsappUrl` |
| ambos os links | os botões ficam inertes, com `title` apontando o arquivo a editar |
| `activationMethod`, `regionRequirements`, `supportPolicy`… | aparece a etiqueta tracejada **“a definir”** no lugar do texto |

Os textos longos (FAQ, etapas, transparência) ficam em
[`src/config/content.ts`](src/config/content.ts) e usam tokens que puxam desse
mesmo config:

```
{{ACTIVATION_METHOD}}  {{REGION_REQUIREMENTS}}  {{ACCOUNT_REQUIREMENTS}}
{{SUPPORT_POLICY}}     {{DELIVERY_TIME}}        {{REFUND_POLICY}}
{{PAYMENT_METHODS}}    {{PRICE}}                {{DURATION}}
```

> A comparação de valor cita **R$ 96,99/mês** como preço público de lista do
> Google AI Pro no Brasil (`referencePricing`, em `offer.ts`), e calcula
> R$ 1.745,82 para 18 meses. Reveja esse valor antes de publicar — o Google pode
> alterá-lo.

---

## 5. Onde colocar as mídias

Duas etapas: jogar o arquivo na pasta e registrar em
[`src/config/showcases.ts`](src/config/showcases.ts).

```
public/showcase/
├── flow/            vídeos do Google Flow
├── gemini/          imagens criadas/editadas (Nano Banana Pro)
├── notebooklm/      prints e áudios do Gemini Notebook
├── deep-research/   prints de relatórios do Deep Research
├── coding/          prints do Antigravity / Jules
└── workspace/       Gemini no Gmail, Docs e Planilhas
```

```ts
export const showcases = {
  flow: [
    { src: "/showcase/flow/flow-01.mp4", type: "video",
      poster: "/showcase/flow/flow-01.jpg",
      alt: "Cena noturna gerada no Flow", ratio: "21/9" },
  ],
  gemini: [], notebooklm: [], deepResearch: [], coding: [], workspace: [],
}
```

Onde cada array aparece na página:

| Array | Seção | Posição |
| --- | --- | --- |
| `flow` | **Flow** | item `[0]` vira o quadro 21:9; `[1..3]`, a tira de apoio |
| `flow` | **Demonstrações** → aba *Vídeo* | mosaico de 4 posições |
| `gemini` | **Gemini** → caso “PDF de 300 páginas” e aba *Imagem* | quadro 3:2 |
| `notebooklm` | **Gemini Notebook** e aba *Estudo* | quadro 16:9 |
| `deepResearch` | **Gemini** → caso “dúvida solta” e aba *Pesquisa* | quadro 3:2 |
| `coding` | **Gemini** → caso “repositório parado” e aba *Código* | quadro 3:2 |
| `workspace` | **Gemini** → caso “caixa de entrada” e aba *Produtividade* | quadro 3:2 |

Regras que o componente já cuida sozinho:

- array vazio → placeholder que faz parte da direção de arte (moldura com marcas
  de enquadramento e o caminho da pasta), nunca um retângulo cinza;
- vídeo com `preload="none"` — nenhum byte baixado antes do play;
- imagem otimizada e com *lazy loading* via `next/image`;
- `alt` é obrigatório no tipo — não dá para esquecer;
- clique nas demonstrações abre lightbox (Esc fecha).

Proporções aceitas: `21/9`, `16/9`, `3/2`, `4/3`, `1/1`, `9/16`.
Prefira `.webp`/`.avif` para imagem e `.mp4` (H.264) **com `poster`** para vídeo.

---

## 6. Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

Para conferir do jeito que vai ao ar (é a build de produção que vale para medir
performance):

```bash
npm run build
npm start        # http://localhost:3000
```

Verificações:

```bash
npm run lint         # ESLint
npx tsc --noEmit     # tipos
```

---

## 6b. Gerando o HTML estático

O projeto é Next.js, então **não existe um `.html` no código-fonte** — o HTML é
gerado a partir dos componentes `.tsx`. Para obter os arquivos de verdade:

```bash
npm run export      # gera a pasta /out
npm run preview     # serve /out em http://localhost:3000
```

O que sai:

```
out/
├── index.html      ← a página inteira, ~255 KB já renderizados
├── 404.html
├── icon.png        ← favicon
└── _next/          ← CSS, JS e fontes
```

Site estático puro: sobe em Hostinger, cPanel, Netlify, Vercel, GitHub Pages,
S3 — qualquer hospedagem, sem Node no servidor. Os caminhos são **relativos**
(`assetPrefix: "."`), então funciona tanto na raiz do domínio quanto em subpasta.

### Sobre abrir o index.html com dois cliques

A página **aparece** — HTML, CSS e fontes carregam. Mas as partes interativas
(mapa do ecossistema, abas do Gemini, categorias das demonstrações, menu do
celular) **não respondem**, porque o Chrome bloqueia o carregamento de scripts
entre arquivos locais no `file://`. Não é bug do projeto: é política de segurança
do navegador, e vale para qualquer app React/Next aberto direto do disco.

Duas formas de ver funcionando de verdade:

```bash
npm run preview                                # ou
python3 -m http.server 3000 --directory out    # qualquer servidor estático serve
```

Ou simplesmente suba a pasta para a hospedagem — lá é HTTP e tudo funciona,
incluindo as interações (verificado: 12 de 12 testes de interação passando).

O `npm run build` + `npm start` continuam funcionando como app Next.js normal —
o modo estático só liga com `STATIC_EXPORT=1`, que o script `export` já define.

---

## 7. Estrutura

```
src/
├── config/
│   ├── offer.ts        ← preço, links, duração, ativação  (EDITE AQUI)
│   ├── content.ts      ← FAQ, etapas, transparência       (EDITE AQUI)
│   ├── showcases.ts    ← registro das mídias              (EDITE AQUI)
│   └── catalog.ts      ← o que o Google AI Pro entrega, com status por item
├── components/
│   ├── layout/         Header · Footer · StickyBuy
│   ├── sections/       Hero · Ecosystem · Outcomes · FlowShowcase · GeminiSection
│   │                   NotebookSection · Showcase · Duration · ValueComparison
│   │                   HowItWorks · Trust · Faq · FinalCta
│   └── ui/             MediaSlot · VideoFrame · BuyButton · OrbitPanel
│                       Reveal · RevealEngine · SectionHead · Tokenized
└── app/                layout.tsx (fontes, SEO, JSON-LD) · page.tsx · globals.css · icon.tsx

next.config.ts          alterna entre app Next.js e export estático
```

---

## 8. Direção de arte

**Conceito: “instrumento”.** Uma ficha técnica de precisão, não um panfleto.

- **Superfícies** — tinta quase preta nos momentos de impacto (hero, Flow,
  demonstrações, fechamento) e dois tons de papel no miolo editorial. A
  alternância dá o ritmo da leitura.
- **Tipografia** — Bricolage Grotesque nos títulos, Instrument Sans no texto,
  JetBrains Mono nos rótulos técnicos e Instrument Serif itálico usado **duas
  vezes na página inteira**: na abertura e no fechamento. É um colchete, não um
  enfeite recorrente.
- **Cor** — as quatro cores do Google entram como marcas de precisão (pontos de
  4 px, ticks), nunca como gradiente de fundo. Sem glow roxo, sem
  glassmorphism, sem cantos muito arredondados (raio de 5 px).
- **Movimento** — revelação no scroll de 620 ms com escalonamento de 30–80 ms,
  varredura do painel orbital em 44 s, marquee em 58 s. Tudo em `transform` e
  `opacity`. Com `prefers-reduced-motion`, o movimento some e o conteúdo fica.
- **Sem JavaScript** a revelação é desligada por um `<noscript>`: animação é
  enfeite, conteúdo que some é defeito.

## 9. O que este site não faz

Por decisão de projeto, e não por falta de tempo:

- não inventa depoimento, nota, selo, contador ou escassez;
- não exibe logo de empresa sugerindo cliente que não existe;
- não afirma parceria, revenda autorizada ou vínculo com o Google;
- não promete “ativação automática”, “vitalício” ou “100% garantido”;
- não anuncia recurso sem a ressalva de região, idade ou limite que ele tem;
- deixa explícito que os limites do plano são maiores que os da conta gratuita,
  **não infinitos**, e que o Google pode mudá-los durante o período.
