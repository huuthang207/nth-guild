import type { ElementType, ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  as?: ElementType;
  children: ReactNode;
  className?: string;
};

export function SectionShell({ id, as, children, className = "" }: SectionShellProps) {
  const Component = as ?? "section";

  return (
    <Component id={id} className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </Component>
  );
}
