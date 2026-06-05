type FeatureCardProps = {
  title: string;
  description: string;
  label: string;
};

export function FeatureCard({ title, description, label }: FeatureCardProps) {
  return (
    <article className="group rounded-[1.75rem] border border-border/70 bg-muted/60 p-6 shadow-glow transition duration-200 hover:-translate-y-1 hover:border-secondary/80 hover:bg-muted motion-reduce:transition-none">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{label}</p>
      <h3 className="mt-4 font-heading text-2xl text-white">{title}</h3>
      <p className="mt-3 text-base text-slate-300">{description}</p>
    </article>
  );
}
