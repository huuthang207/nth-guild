import { workflowSteps } from "@/lib/landing-content";
import { SectionShell } from "./SectionShell";

export function WorkflowSection() {
  return (
    <SectionShell id="workflow" className="scroll-mt-28 py-16 lg:py-24">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-secondary">Quy trình</p>
          <h2 className="mt-3 font-heading text-3xl text-white sm:text-5xl">Từ server Discord đến quản lý bang hội.</h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <article key={step.title} className="rounded-[1.5rem] border border-border/60 bg-background/70 p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-white">
                {index + 1}
              </div>
              <h3 className="font-heading text-2xl text-white">{step.title}</h3>
              <p className="mt-3 text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
