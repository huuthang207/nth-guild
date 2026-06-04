export const ctaLinks = {
  addBot: "#",
  login: "#",
} as const;

export const navItems = [
  { label: "Tính năng", href: "#features" },
  { label: "Quy trình", href: "#workflow" },
] as const;

export const features = [
  {
    title: "Quản lý thành viên",
    description:
      "Gom thông tin thành viên vào một luồng rõ ràng để Bang Chủ dễ nắm quân số và trạng thái trong Discord.",
    label: "Member Core",
  },
  {
    title: "Theo dõi hoạt động",
    description:
      "Nhanh chóng nhận biết ai đang hoạt động, ai cần nhắc nhở và nhóm nào cần được ưu tiên hỗ trợ.",
    label: "Activity Scan",
  },
  {
    title: "Đồng bộ vai trò Discord",
    description:
      "Chuẩn bị nền tảng để tổ chức thành viên theo vai trò, nhóm nhiệm vụ hoặc cấp bậc bang hội.",
    label: "Role Sync",
  },
  {
    title: "Báo cáo nhanh cho Bang Chủ",
    description:
      "Tóm tắt tình hình bang hội bằng các block dễ đọc, giảm thời gian kiểm tra thủ công.",
    label: "Guild Pulse",
  },
] as const;

export const workflowSteps = [
  {
    title: "Thêm bot",
    description: "Bắt đầu bằng thao tác thêm NTH Guild vào server Discord của bang hội.",
  },
  {
    title: "Cấu hình bang hội",
    description: "Thiết lập các thông tin cơ bản để bot hiểu cấu trúc quản lý thành viên.",
  },
  {
    title: "Theo dõi thành viên",
    description: "Xem trạng thái thành viên và nắm tình hình bang hội ngay trong Discord.",
  },
] as const;

export const mockMembers = [
  { name: "Hàn Giang", role: "Bang Chủ", status: "Online", tone: "good" },
  { name: "Mặc Vũ", role: "Tinh Anh", status: "Đã điểm danh", tone: "good" },
  { name: "Thanh Phong", role: "Thành viên", status: "Cần nhắc", tone: "warn" },
] as const;
