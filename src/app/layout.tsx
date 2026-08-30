import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { offerConfig } from "@/config/offer";
import { faq } from "@/config/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: "italic",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

const title = `${offerConfig.productName} — ${offerConfig.duration} de acesso`;
const description =
  "Pesquise com o Deep Research, gere vídeo no Flow, crie imagens em 4K, estude centenas de páginas no Gemini Notebook e programe com o Antigravity. Um ecossistema, 18 meses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: title,
    template: `%s — ${offerConfig.productName}`,
  },
  description,
  applicationName: offerConfig.brandName,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    siteName: offerConfig.brandName,
  },
  twitter: { card: "summary_large_image", title, description },
  // caminho relativo para o favicon funcionar também em deploy de subpasta
  icons: { icon: "./icon.png" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
  ],
  colorScheme: "light",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\{\{\w+\}\}/g, "") },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        {/* Sem JavaScript o conteúdo não pode sumir: a revelação é um enfeite,
            não um pré-requisito para ler a página. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </body>
    </html>
  );
}
