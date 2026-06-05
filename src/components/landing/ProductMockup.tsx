import { mockMembers } from "@/lib/landing-content";

const toneStyles = {
  good: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
  warn: "border-amber-300/30 bg-amber-300/10 text-amber-200",
} as const;

export function ProductMockup() {
  return (
    <div className="relative rounded-[2rem] border border-border/80 bg-muted/70 p-4 shadow-glow backdrop-blur">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/20 blur-2xl" aria-hidden="true" />
      <div className="rounded-[1.5rem] border border-white/10 bg-background/80 p-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Guild Pulse</p>
            <h2 className="mt-1 font-heading text-xl text-white">Thành viên hôm nay</h2>
          </div>
          <div className="rounded-2xl border border-accent/40 bg-accent/10 px-3 py-2 text-sm font-bold text-rose-100">
            128 online
          </div>
        </div>

        <div className="space-y-3">
          {mockMembers.map((member) => (
            <div key={member.name} className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <div>
                <p className="font-semibold text-white">{member.name}</p>
                <p className="text-sm text-slate-400">{member.role}</p>
              </div>
              <span className={`self-center rounded-full border px-3 py-1 text-xs font-bold ${toneStyles[member.tone]}`}>
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
