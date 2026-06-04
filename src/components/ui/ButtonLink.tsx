import type { AnchorHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "bg-accent text-white shadow-rose hover:-translate-y-0.5 hover:bg-rose-400 hover:shadow-[0_0_42px_rgba(244,63,94,0.36)]",
  secondary:
    "border border-secondary/60 bg-white/5 text-foreground hover:-translate-y-0.5 hover:border-secondary hover:bg-white/10",
} as const;

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: keyof typeof variants;
};

export function ButtonLink({ children, className = "", variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center font-semibold transition duration-200 ease-out focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
