# NTH Guild

NTH Guild là landing page giới thiệu dịch vụ Discord bot hỗ trợ Bang Chủ game Nghịch Thủy Hàn quản lý thành viên bang hội ngay trong Discord.

Trang hiện là MVP tĩnh, tập trung vào giới thiệu sản phẩm, lợi ích chính và luồng sử dụng cơ bản. Các CTA như **Thêm Bot Vào Server** và **Đăng Nhập** đang dùng link placeholder `#` cho đến khi có Discord invite/OAuth thật.

## Tính năng landing page

- Hero section giới thiệu dịch vụ cho Bang Chủ.
- Mockup quản lý thành viên dạng block.
- Danh sách tính năng chính:
  - Quản lý thành viên.
  - Theo dõi hoạt động.
  - Đồng bộ vai trò Discord.
  - Báo cáo nhanh cho Bang Chủ.
- Quy trình 3 bước: thêm bot, cấu hình bang hội, theo dõi thành viên.
- Final CTA và footer.
- Giao diện vibrant, block-based, mobile-first.

## Công nghệ

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- TypeScript
- ESLint

## Yêu cầu môi trường

- Node.js phiên bản LTS khuyến nghị.
- npm.

## Cài đặt

```bash
npm install
```

## Chạy môi trường development

```bash
npm run dev
```

Mặc định app chạy tại:

```text
http://localhost:3000
```

Nếu muốn chỉ định port khác:

```bash
npm run dev -- --port 3001
```

## Build production

```bash
npm run build
```

## Chạy production server

Sau khi build thành công:

```bash
npm run start
```

Chỉ định port production:

```bash
npm run start -- --port 3001
```

## Lint

```bash
npm run lint
```

## Cấu trúc chính

```text
src/app/page.tsx                  # Compose toàn bộ landing page
src/app/layout.tsx                # Metadata, font setup, favicon
src/app/globals.css               # Global styles, color tokens, focus, reduced motion
src/lib/landing-content.ts        # Nội dung tĩnh: nav, CTA links, features, workflow, mock members
src/components/landing/           # Các section và component landing page
src/components/ui/ButtonLink.tsx  # CTA/link primitive
public/favicon.svg                # Favicon
```

## Ghi chú MVP

- Không có backend, database, Discord SDK hoặc OAuth trong phiên bản hiện tại.
- CTA URL đang là `#` trong `src/lib/landing-content.ts`.
- Khi có Discord invite/login thật, cập nhật `ctaLinks.addBot` và `ctaLinks.login`.
