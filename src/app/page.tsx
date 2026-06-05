import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { SectionShell } from "@/components/landing/SectionShell";

export default function Home() {
  return (
    <main className="min-h-dvh overflow-hidden">
      <Header />
      <SectionShell className="py-20 text-center text-slate-300">
        <h1 className="font-heading text-4xl text-white">NTH Guild</h1>
        <p className="mt-4 text-lg">Landing page shell is ready.</p>
      </SectionShell>
      <div id="features" className="scroll-mt-28" aria-hidden="true" />
      <div id="workflow" className="scroll-mt-28" aria-hidden="true" />
      <Footer />
    </main>
  );
}
