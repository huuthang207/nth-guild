import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";

export default function Home() {
  return (
    <main className="min-h-dvh overflow-hidden">
      <Header />
      <HeroSection />
      <div id="features" className="scroll-mt-28" aria-hidden="true" />
      <div id="workflow" className="scroll-mt-28" aria-hidden="true" />
      <Footer />
    </main>
  );
}
