import type { ElementType, HTMLAttributes, ReactNode } from "react";

type SectionShellProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
};

export function SectionShell({ as, children, className = "", ...props }: SectionShellProps) {
  const Component = as ?? "section";

  return (
    <Component className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      {children}
    </Component>
  );
}
