import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyBuy } from "@/components/layout/StickyBuy";
import { Hero } from "@/components/sections/Hero";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Outcomes } from "@/components/sections/Outcomes";
import { FlowShowcase } from "@/components/sections/FlowShowcase";
import { GeminiSection } from "@/components/sections/GeminiSection";
import { NotebookSection } from "@/components/sections/NotebookSection";
import { Showcase } from "@/components/sections/Showcase";
import { Duration } from "@/components/sections/Duration";
import { ValueComparison } from "@/components/sections/ValueComparison";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Trust } from "@/components/sections/Trust";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { RevealEngine } from "@/components/ui/RevealEngine";

/**
 * Ordem da narrativa:
 * o que é -> o tamanho do pacote -> o que muda -> as ferramentas em detalhe
 * -> provas -> por que 18 meses -> como funciona -> objeções -> compra.
 */
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ecosystem />
        <Outcomes />
        <FlowShowcase />
        <GeminiSection />
        <NotebookSection />
        <Showcase />
        <Duration />
        <ValueComparison />
        <HowItWorks />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBuy />
      <RevealEngine />
    </>
  );
}
