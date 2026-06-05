import { ctaLinks } from "@/lib/landing-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductMockup } from "./ProductMockup";
import { SectionShell } from "./SectionShell";

export function HeroSection() {
  return (
    <SectionShell className="grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
      <div className="max-w-3xl">
        <p className="mb-5 inline-flex rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.2em] text-secondary">
          Discord Bot cho Bang Chủ
        </p>
        <h1 className="font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-7xl">
          Quản lý thành viên bang hội ngay trong Discord.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">
          NTH Guild giúp Bang Chủ Nghịch Thủy Hàn giảm việc thủ công, nắm tình hình thành viên nhanh hơn và giữ server Discord gọn gàng hơn.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={ctaLinks.addBot}>Thêm Bot Vào Server</ButtonLink>
          <ButtonLink href={ctaLinks.login} variant="secondary">
            Đăng Nhập
          </ButtonLink>
        </div>
      </div>

      <ProductMockup />
    </SectionShell>
  );
}
