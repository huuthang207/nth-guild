import { SectionShell } from "./SectionShell";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-slate-400">
      <SectionShell as="div" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading text-base text-white">NTH Guild</p>
        <p>Discord bot quản lý thành viên bang hội cho Bang Chủ Nghịch Thủy Hàn.</p>
      </SectionShell>
    </footer>
  );
}
