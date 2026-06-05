# NTH Guild Landing Page Design

Date: 2026-06-05

## Summary

Build a static landing page for **NTH Guild**, a Discord bot service that helps Bang Chủ in Nghịch Thủy Hàn manage guild members directly inside Discord.

The first version is a visual and content MVP. It does not implement Discord OAuth, a real bot invite flow, backend logic, forms, pricing, or dashboard functionality. The two required calls to action, **“Thêm Bot”** and **“Đăng Nhập”**, use placeholder `#` links until real Discord URLs are available.

## Goals

- Present NTH Guild as a simple, useful Discord-based member management service for Nghịch Thủy Hàn guild leaders.
- Use a **Vibrant & Block-based** visual style while keeping the content **Minimal & Direct**.
- Make the page easy to scan on mobile and desktop.
- Provide clear CTA placement for adding the bot and logging in.
- Create a foundation that can later expand into real Discord invite, OAuth login, and dashboard flows.

## Non-goals

- No real Discord OAuth implementation.
- No real Discord bot invite URL.
- No backend, API calls, database, or auth state.
- No pricing section.
- No user input forms.
- No production dashboard.

## Technology

Use **Next.js + Tailwind CSS**.

Reasons:

- Good fit for a static landing page.
- Strong responsive styling support with Tailwind.
- Easy to extend later with OAuth routes, dashboard pages, or server-side features.
- Good SEO and routing defaults for future growth.

## Information Architecture

The page is a single static landing page with anchor-style navigation.

### 1. Header

Purpose: establish brand and provide quick actions.

Content:

- Brand text: `NTH Guild`
- Minimal navigation: `Tính năng`, `Quy trình`
- Secondary CTA: `Đăng Nhập`

Behavior:

- Header remains visually lightweight.
- Navigation links scroll to local page sections if anchors are implemented.
- `Đăng Nhập` points to `#` in MVP.

### 2. Hero

Purpose: immediately explain what the service does and who it is for.

Content direction:

- Headline: communicate Discord-based guild member management for Bang Chủ.
- Supporting copy: explain that the bot reduces manual work and helps track member status faster.
- CTA group:
  - Primary: `Thêm Bot`
  - Secondary: `Đăng Nhập`
- Product-style mockup block showing a simplified member management snapshot.

The mockup should be CSS/SVG-based, not dependent on image assets. It can show rows such as member name, role, activity/check-in status, or warning state.

### 3. Features

Purpose: show the main benefits in scannable blocks.

Use 3–4 cards:

1. **Quản lý thành viên** — keep member information organized in Discord.
2. **Theo dõi hoạt động** — identify active/inactive members or check-in status.
3. **Đồng bộ vai trò Discord** — prepare the concept of role-based organization.
4. **Báo cáo nhanh cho Bang Chủ** — summarize guild status without manual counting.

Each card should be short, benefit-first, and visually block-based.

### 4. Workflow

Purpose: explain how simple adoption will be.

Three steps:

1. **Thêm bot** — Bang Chủ adds the bot to the Discord server.
2. **Cấu hình bang hội** — choose basic guild/member settings.
3. **Theo dõi thành viên** — use Discord to monitor and manage members.

The wording should avoid claiming integrations that are not implemented yet. It should describe the product direction without promising live functionality in the MVP.

### 5. Final CTA and Footer

Purpose: close with one clear action path.

Content:

- Short reminder of the value: manage guild members faster and with less manual work.
- Primary CTA: `Thêm Bot`
- Secondary CTA: `Đăng Nhập`
- Footer text: simple brand/copyright-style line.

## Visual Design System

Use UI UX PROMAX guidance for a gaming/social landing page.

### Style

- Primary style: **Vibrant & Block-based**
- Content approach: **Minimal & Direct**
- Mood: gaming, Discord-friendly, energetic, modern, easy to scan

### Color Tokens

Use semantic tokens rather than raw colors scattered across components.

| Role          | Value     |
| ------------- | --------- |
| Background    | `#0F0F23` |
| Foreground    | `#E2E8F0` |
| Primary       | `#7C3AED` |
| On Primary    | `#FFFFFF` |
| Secondary     | `#A78BFA` |
| Accent / CTA  | `#F43F5E` |
| Muted Surface | `#27273B` |
| Border        | `#4C1D95` |
| Destructive   | `#EF4444` |
| Ring / Focus  | `#7C3AED` |

Design notes:

- Use the dark background as the page base.
- Use purple surfaces and borders for block structure.
- Use rose accent mainly for the primary CTA and selected highlights.
- Ensure foreground/background contrast meets WCAG AA for normal text.

### Typography

Use the UI UX PROMAX recommended gaming font pairing:

- Heading: **Russo One**
- Body: **Chakra Petch**

Implementation note:

```css
@import url("https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&family=Russo+One&display=swap");
```

Typography rules:

- Body text minimum: 16px.
- Body line-height: 1.5–1.7.
- Headings should be large and high contrast, but not cramped.
- Keep desktop text line length readable, around 60–75 characters.

### Layout

- Mobile-first.
- Test breakpoints: 375px, 768px, 1024px, 1440px.
- Use a consistent max-width container on desktop.
- Use 4/8px spacing rhythm.
- Avoid horizontal scroll.
- Use large section spacing, especially between hero, features, workflow, and final CTA.

### Components and Effects

- Cards: large radius, visible border, dark purple surface, subtle shadow/glow.
- Buttons: high contrast, clear hover and focus states.
- Icons: use SVG/vector icons only if icons are added. Do not use emoji as structural icons.
- Motion: 150–300ms transitions for hover/focus only.
- Respect `prefers-reduced-motion`.
- Use `transform` and `opacity` for animation; avoid animating layout dimensions.

## Component Plan

Primary components:

- `Header`
- `HeroSection`
- `FeatureCard`
- `WorkflowStep`
- `CTASection`
- `Footer`

For the MVP, components can either be colocated in `app/page.tsx` if the page remains short, or extracted into a `components/` directory if the implementation becomes long. The final choice should follow readability: if `page.tsx` becomes hard to scan, extract components.

Feature and workflow content should be represented as small arrays and rendered consistently. This keeps the structure easy to update later.

## Data Flow

The MVP is static.

- No API calls.
- No database.
- No auth state.
- No Discord SDK.
- CTA `href` values are `#`.
- All copy and UI data live in local constants.

Future enhancement path:

- Replace `#` with Discord invite and login URLs.
- Optionally use environment variables such as `NEXT_PUBLIC_DISCORD_INVITE_URL` and `NEXT_PUBLIC_LOGIN_URL` with `#` fallback.
- Add real auth/dashboard routes after this landing page is stable.

## Error Handling

Because the MVP is static, runtime error handling is minimal.

Required safeguards:

- Placeholder links must not break rendering.
- Components must render correctly without external image assets.
- Font loading should use `display=swap` to avoid invisible text.
- Interactive elements must have visible focus states.

## Accessibility Requirements

- Sequential heading structure, starting with one `h1`.
- CTA buttons/links have clear text labels.
- Keyboard tab order follows visual order.
- Visible focus ring on all interactive elements.
- Text contrast meets WCAG AA.
- Touch/click targets are at least 44px tall.
- Color is not the only way to communicate status in the mockup.
- Reduced-motion preference is respected.

## Verification Plan

After implementation, verify:

1. Project installs and builds successfully.
2. Landing page renders locally.
3. No obvious console errors.
4. Page is responsive at 375px, 768px, 1024px, and 1440px widths.
5. Required CTA text appears:
   - `Thêm Bot`
   - `Đăng Nhập`
6. Keyboard navigation reaches header links and CTA links.
7. Focus rings are visible.
8. No horizontal scroll on small screens.
9. UI follows the selected color, typography, spacing, and block-based style.
10. UI UX PROMAX critical checks are met for accessibility, touch targets, responsive layout, and motion.

## Approved Direction

The approved direction is approach 1: a **hero-centric static landing page** with a small product-style mockup, feature blocks, workflow steps, final CTA, and footer.
