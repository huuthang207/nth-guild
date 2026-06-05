import { ctaLinks, navItems } from "@/lib/landing-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionShell } from "./SectionShell";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <SectionShell as="div" className="flex min-h-16 items-center justify-between gap-4 py-3">
        <a href="#top" className="font-heading text-xl tracking-wide text-white">
          NTH <span className="text-secondary">Guild</span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 text-sm font-semibold text-slate-300 sm:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink href={ctaLinks.login} variant="secondary" className="px-4 py-2 text-sm">
          Đăng Nhập
        </ButtonLink>
      </SectionShell>
    </header>
  );
}
