import { features } from "@/lib/landing-content";
import { FeatureCard } from "./FeatureCard";
import { SectionShell } from "./SectionShell";

export function FeaturesSection() {
  return (
    <SectionShell id="features" className="scroll-mt-28 py-16 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-accent">Tính năng</p>
        <h2 className="mt-3 font-heading text-3xl text-white sm:text-5xl">Những block quản lý Bang Chủ cần.</h2>
        <p className="mt-4 text-lg text-slate-300">
          Tập trung vào các việc lặp lại khi quản lý thành viên, để Discord trở thành trung tâm vận hành bang hội.
        </p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </SectionShell>
  );
}
