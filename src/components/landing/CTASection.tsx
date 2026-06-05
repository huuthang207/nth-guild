import { ctaLinks } from "@/lib/landing-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionShell } from "./SectionShell";

export function CTASection() {
  return (
    <SectionShell as="div" className="py-16 lg:py-24">
      <section className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-gradient-to-br from-primary/60 via-muted to-accent/30 p-8 text-center shadow-rose sm:p-12">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-rose-100">Sẵn sàng gọn hóa bang hội?</p>
          <h2 className="mt-4 font-heading text-3xl text-white sm:text-5xl">Để NTH Guild phụ Bang Chủ phần việc lặp lại.</h2>
          <p className="mt-5 text-lg text-rose-50/90">
            Bắt đầu với landing page MVP hôm nay, và thay link Discord thật khi bot sẵn sàng hoạt động.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={ctaLinks.addBot}>Thêm Bot Vào Server</ButtonLink>
            <ButtonLink href={ctaLinks.login} variant="secondary">
              Đăng Nhập
            </ButtonLink>
          </div>
        </div>
      </section>
    </SectionShell>
  );
}
