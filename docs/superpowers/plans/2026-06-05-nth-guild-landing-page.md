# NTH Guild Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static Next.js + Tailwind CSS landing page for NTH Guild with a vibrant block-based gaming style, CTA links, feature blocks, workflow steps, and final CTA.

**Architecture:** Scaffold a new App Router Next.js project in the repository root, then implement the landing page as focused React components under `src/components/landing/`. Keep all landing content local and static, with shared constants in `src/lib/landing-content.ts`. Use Tailwind theme tokens and global CSS variables for the UI UX PROMAX color and typography system.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, ESLint, Google Fonts via `next/font/google`.

---

## File Structure

Create or modify these files:

- Create: `package.json` — npm scripts and dependencies for Next.js, React, Tailwind, TypeScript, ESLint.
- Create: `next.config.ts` — minimal Next.js config.
- Create: `tsconfig.json` — TypeScript settings for Next.js.
- Create: `postcss.config.mjs` — Tailwind PostCSS setup.
- Create: `tailwind.config.ts` — Tailwind content paths, semantic color tokens, font families, custom shadows.
- Create: `eslint.config.mjs` — Next.js ESLint flat config.
- Create: `.gitignore` — ignore dependencies, build outputs, env files.
- Create: `src/app/layout.tsx` — root HTML layout, metadata, font variables.
- Create: `src/app/page.tsx` — compose the landing page sections.
- Create: `src/app/globals.css` — CSS variables, Tailwind layers, global body/focus/reduced-motion styles.
- Create: `src/lib/landing-content.ts` — static content arrays for features, workflow, mock member rows, CTA links.
- Create: `src/components/landing/Header.tsx` — brand, anchor nav, login CTA.
- Create: `src/components/landing/HeroSection.tsx` — headline, copy, CTA group, product mockup.
- Create: `src/components/landing/FeatureCard.tsx` — reusable feature card.
- Create: `src/components/landing/FeaturesSection.tsx` — render feature grid.
- Create: `src/components/landing/WorkflowSection.tsx` — render 3-step workflow.
- Create: `src/components/landing/CTASection.tsx` — final CTA block.
- Create: `src/components/landing/Footer.tsx` — minimal footer.
- Create: `src/components/landing/ProductMockup.tsx` — CSS-based member-management mockup.
- Create: `src/components/landing/SectionShell.tsx` — shared max-width/spacing wrapper.
- Create: `src/components/ui/ButtonLink.tsx` — accessible reusable CTA link styles.

The implementation should not add backend routes, Discord SDKs, OAuth, forms, or real invite URLs. All CTA href values stay `#`.

---

### Task 1: Scaffold Next.js + Tailwind project files

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `eslint.config.mjs`
- Create: `.gitignore`

- [ ] **Step 1: Create `package.json`**

Write exactly:

```json
{
  "name": "nth-guild",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@next/font": "latest",
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "@eslint/eslintrc": "latest",
    "@tailwindcss/postcss": "latest",
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "autoprefixer": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest",
    "postcss": "latest",
    "tailwindcss": "latest",
    "typescript": "latest"
  }
}
```

- [ ] **Step 2: Create `next.config.ts`**

Write exactly:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

- [ ] **Step 3: Create `tsconfig.json`**

Write exactly:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create `postcss.config.mjs`**

Write exactly:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- [ ] **Step 5: Create `tailwind.config.ts`**

Write exactly:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        primary: "var(--color-primary)",
        "on-primary": "var(--color-on-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        destructive: "var(--color-destructive)",
        ring: "var(--color-ring)",
      },
      fontFamily: {
        heading: ["var(--font-russo-one)", "system-ui", "sans-serif"],
        body: ["var(--font-chakra-petch)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(124, 58, 237, 0.28)",
        rose: "0 0 34px rgba(244, 63, 94, 0.26)",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 6: Create `eslint.config.mjs`**

Write exactly:

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [...compat.extends("next/core-web-vitals", "next/typescript")];

export default eslintConfig;
```

- [ ] **Step 7: Create `.gitignore`**

Write exactly:

```gitignore
node_modules
.next
out
build
coverage
.env
.env*.local
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.DS_Store
```

- [ ] **Step 8: Install dependencies**

Run:

```powershell
npm install
```

Expected: `package-lock.json` is created and npm finishes with no fatal errors.

- [ ] **Step 9: Run build to verify scaffold**

Run:

```powershell
npm run build
```

Expected: FAIL because `src/app` does not exist yet. This verifies dependencies and scripts are present; the missing app will be added in Task 2.

- [ ] **Step 10: Commit scaffold**

Run:

```powershell
git add package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs tailwind.config.ts eslint.config.mjs .gitignore
git commit -m @'
chore: scaffold Next.js Tailwind app

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 2: Add root layout, global styles, and static landing content

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/lib/landing-content.ts`

- [ ] **Step 1: Create `src/app/layout.tsx`**

Write exactly:

```tsx
import type { Metadata } from "next";
import { Chakra_Petch, Russo_One } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const russoOne = Russo_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-russo-one",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NTH Guild | Discord bot quản lý bang hội",
  description:
    "Landing page giới thiệu NTH Guild, bot Discord giúp Bang Chủ Nghịch Thủy Hàn quản lý thành viên bang hội gọn hơn.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${chakraPetch.variable} ${russoOne.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Create `src/app/globals.css`**

Write exactly:

```css
@import "tailwindcss";

:root {
  --color-background: #0f0f23;
  --color-foreground: #e2e8f0;
  --color-primary: #7c3aed;
  --color-on-primary: #ffffff;
  --color-secondary: #a78bfa;
  --color-accent: #f43f5e;
  --color-muted: #27273b;
  --color-border: #4c1d95;
  --color-destructive: #ef4444;
  --color-ring: #a78bfa;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100dvh;
  overflow-x: hidden;
  background:
    radial-gradient(circle at top left, rgba(124, 58, 237, 0.28), transparent 32rem),
    radial-gradient(circle at 85% 12%, rgba(244, 63, 94, 0.2), transparent 28rem),
    var(--color-background);
  color: var(--color-foreground);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  line-height: 1.6;
}

::selection {
  background: var(--color-accent);
  color: var(--color-on-primary);
}

:focus-visible {
  outline: 3px solid var(--color-ring);
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 3: Create `src/lib/landing-content.ts`**

Write exactly:

```ts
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
```

- [ ] **Step 4: Run build to verify layout compiles so far**

Run:

```powershell
npm run build
```

Expected: FAIL because `src/app/page.tsx` does not exist yet. There should be no TypeScript errors in `layout.tsx` or `landing-content.ts`.

- [ ] **Step 5: Commit layout and content foundation**

Run:

```powershell
git add src/app/layout.tsx src/app/globals.css src/lib/landing-content.ts
git commit -m @'
feat: add landing page foundation

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 3: Add shared UI primitives and section shell

**Files:**
- Create: `src/components/ui/ButtonLink.tsx`
- Create: `src/components/landing/SectionShell.tsx`

- [ ] **Step 1: Create `src/components/ui/ButtonLink.tsx`**

Write exactly:

```tsx
import type { AnchorHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "bg-accent text-white shadow-rose hover:-translate-y-0.5 hover:bg-rose-400 hover:shadow-[0_0_42px_rgba(244,63,94,0.36)]",
  secondary:
    "border border-secondary/60 bg-white/5 text-foreground hover:-translate-y-0.5 hover:border-secondary hover:bg-white/10",
} as const;

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: keyof typeof variants;
};

export function ButtonLink({ children, className = "", variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center font-semibold transition duration-200 ease-out motion-reduce:transition-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
```

- [ ] **Step 2: Create `src/components/landing/SectionShell.tsx`**

Write exactly:

```tsx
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
```

- [ ] **Step 3: Run TypeScript check through build**

Run:

```powershell
npm run build
```

Expected: FAIL only because `src/app/page.tsx` is still missing. No errors should mention `ButtonLink` or `SectionShell`.

- [ ] **Step 4: Commit shared primitives**

Run:

```powershell
git add src/components/ui/ButtonLink.tsx src/components/landing/SectionShell.tsx
git commit -m @'
feat: add landing UI primitives

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 4: Add header, footer, and page composition shell

**Files:**
- Create: `src/components/landing/Header.tsx`
- Create: `src/components/landing/Footer.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create `src/components/landing/Header.tsx`**

Write exactly:

```tsx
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
```

- [ ] **Step 2: Create `src/components/landing/Footer.tsx`**

Write exactly:

```tsx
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
```

- [ ] **Step 3: Create `src/app/page.tsx` shell**

Write exactly:

```tsx
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";

export default function Home() {
  return (
    <main id="top" className="min-h-dvh overflow-hidden">
      <Header />
      <div className="py-20 text-center text-slate-300">
        <h1 className="font-heading text-4xl text-white">NTH Guild</h1>
        <p className="mt-4 text-lg">Landing page shell is ready.</p>
      </div>
      <Footer />
    </main>
  );
}
```

- [ ] **Step 4: Run build**

Run:

```powershell
npm run build
```

Expected: PASS. The app now has a valid page and layout.

- [ ] **Step 5: Commit shell page**

Run:

```powershell
git add src/components/landing/Header.tsx src/components/landing/Footer.tsx src/app/page.tsx
git commit -m @'
feat: add landing page shell

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 5: Add hero section and product mockup

**Files:**
- Create: `src/components/landing/ProductMockup.tsx`
- Create: `src/components/landing/HeroSection.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create `src/components/landing/ProductMockup.tsx`**

Write exactly:

```tsx
import { mockMembers } from "@/lib/landing-content";

const toneStyles = {
  good: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
  warn: "border-amber-300/30 bg-amber-300/10 text-amber-200",
} as const;

export function ProductMockup() {
  return (
    <div className="relative rounded-[2rem] border border-border/80 bg-muted/70 p-4 shadow-glow backdrop-blur">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/20 blur-2xl" aria-hidden="true" />
      <div className="rounded-[1.5rem] border border-white/10 bg-background/80 p-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Guild Pulse</p>
            <h2 className="mt-1 font-heading text-xl text-white">Thành viên hôm nay</h2>
          </div>
          <div className="rounded-2xl border border-accent/40 bg-accent/10 px-3 py-2 text-sm font-bold text-rose-100">
            128 online
          </div>
        </div>

        <div className="space-y-3">
          {mockMembers.map((member) => (
            <div key={member.name} className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <div>
                <p className="font-semibold text-white">{member.name}</p>
                <p className="text-sm text-slate-400">{member.role}</p>
              </div>
              <span className={`self-center rounded-full border px-3 py-1 text-xs font-bold ${toneStyles[member.tone]}`}>
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/landing/HeroSection.tsx`**

Write exactly:

```tsx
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
          <ButtonLink href={ctaLinks.addBot}>Thêm Bot</ButtonLink>
          <ButtonLink href={ctaLinks.login} variant="secondary">
            Đăng Nhập
          </ButtonLink>
        </div>
      </div>

      <ProductMockup />
    </SectionShell>
  );
}
```

- [ ] **Step 3: Update `src/app/page.tsx` to include hero**

Replace the file with:

```tsx
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";

export default function Home() {
  return (
    <main id="top" className="min-h-dvh overflow-hidden">
      <Header />
      <HeroSection />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 4: Run build**

Run:

```powershell
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit hero and mockup**

Run:

```powershell
git add src/components/landing/ProductMockup.tsx src/components/landing/HeroSection.tsx src/app/page.tsx
git commit -m @'
feat: add landing hero section

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 6: Add features and workflow sections

**Files:**
- Create: `src/components/landing/FeatureCard.tsx`
- Create: `src/components/landing/FeaturesSection.tsx`
- Create: `src/components/landing/WorkflowSection.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create `src/components/landing/FeatureCard.tsx`**

Write exactly:

```tsx
type FeatureCardProps = {
  title: string;
  description: string;
  label: string;
};

export function FeatureCard({ title, description, label }: FeatureCardProps) {
  return (
    <article className="group rounded-[1.75rem] border border-border/70 bg-muted/60 p-6 shadow-glow transition duration-200 hover:-translate-y-1 hover:border-secondary/80 hover:bg-muted motion-reduce:transition-none">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{label}</p>
      <h3 className="mt-4 font-heading text-2xl text-white">{title}</h3>
      <p className="mt-3 text-base text-slate-300">{description}</p>
    </article>
  );
}
```

- [ ] **Step 2: Create `src/components/landing/FeaturesSection.tsx`**

Write exactly:

```tsx
import { features } from "@/lib/landing-content";
import { FeatureCard } from "./FeatureCard";
import { SectionShell } from "./SectionShell";

export function FeaturesSection() {
  return (
    <SectionShell id="features" className="py-16 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-accent">Tính năng</p>
        <h2 className="mt-3 font-heading text-3xl text-white sm:text-5xl">Những block quản lý Bang Chủ cần.</h2>
        <p className="mt-4 text-lg text-slate-300">
          Tập trung vào các việc lặp lại khi quản lý thành viên, để Discord trở thành trung tâm vận hành bang hội.
        </p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </SectionShell>
  );
}
```

- [ ] **Step 3: Create `src/components/landing/WorkflowSection.tsx`**

Write exactly:

```tsx
import { workflowSteps } from "@/lib/landing-content";
import { SectionShell } from "./SectionShell";

export function WorkflowSection() {
  return (
    <SectionShell id="workflow" className="py-16 lg:py-24">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-secondary">Quy trình</p>
          <h2 className="mt-3 font-heading text-3xl text-white sm:text-5xl">Từ server Discord đến quản lý bang hội.</h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <article key={step.title} className="rounded-[1.5rem] border border-border/60 bg-background/70 p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-white">
                {index + 1}
              </div>
              <h3 className="font-heading text-2xl text-white">{step.title}</h3>
              <p className="mt-3 text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
```

- [ ] **Step 4: Update `src/app/page.tsx` to include sections**

Replace the file with:

```tsx
import { CTASection } from "@/components/landing/CTASection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { WorkflowSection } from "@/components/landing/WorkflowSection";

export default function Home() {
  return (
    <main id="top" className="min-h-dvh overflow-hidden">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <WorkflowSection />
      <CTASection />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 5: Run build to confirm the missing CTA section is the only expected error**

Run:

```powershell
npm run build
```

Expected: FAIL because `src/components/landing/CTASection.tsx` has not been created yet. No errors should mention `FeaturesSection`, `FeatureCard`, or `WorkflowSection`.

- [ ] **Step 6: Commit feature and workflow sections**

Run:

```powershell
git add src/components/landing/FeatureCard.tsx src/components/landing/FeaturesSection.tsx src/components/landing/WorkflowSection.tsx src/app/page.tsx
git commit -m @'
feat: add feature and workflow sections

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 7: Add final CTA section and complete page composition

**Files:**
- Create: `src/components/landing/CTASection.tsx`

- [ ] **Step 1: Create `src/components/landing/CTASection.tsx`**

Write exactly:

```tsx
import { ctaLinks } from "@/lib/landing-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionShell } from "./SectionShell";

export function CTASection() {
  return (
    <SectionShell className="py-16 lg:py-24">
      <section className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-gradient-to-br from-primary/60 via-muted to-accent/30 p-8 text-center shadow-rose sm:p-12">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-rose-100">Sẵn sàng gọn hóa bang hội?</p>
          <h2 className="mt-4 font-heading text-3xl text-white sm:text-5xl">Để NTH Guild phụ Bang Chủ phần việc lặp lại.</h2>
          <p className="mt-5 text-lg text-rose-50/90">
            Bắt đầu với landing page MVP hôm nay, và thay link Discord thật khi bot sẵn sàng hoạt động.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={ctaLinks.addBot}>Thêm Bot</ButtonLink>
            <ButtonLink href={ctaLinks.login} variant="secondary">
              Đăng Nhập
            </ButtonLink>
          </div>
        </div>
      </section>
    </SectionShell>
  );
}
```

- [ ] **Step 2: Run build**

Run:

```powershell
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit completed landing page**

Run:

```powershell
git add src/components/landing/CTASection.tsx
git commit -m @'
feat: add final landing CTA

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds.

---

### Task 8: Verify content, accessibility basics, and responsive behavior

**Files:**
- Modify only if verification finds a concrete issue:
  - `src/app/page.tsx`
  - `src/app/globals.css`
  - `src/components/landing/*.tsx`
  - `src/components/ui/ButtonLink.tsx`

- [ ] **Step 1: Run lint**

Run:

```powershell
npm run lint
```

Expected: PASS. If `next lint` is unavailable in the installed Next.js version, replace the script in `package.json` with `"lint": "eslint ."`, run `npm run lint`, and commit that script fix with the verification fixes.

- [ ] **Step 2: Run production build**

Run:

```powershell
npm run build
```

Expected: PASS.

- [ ] **Step 3: Start local dev server**

Run:

```powershell
npm run dev
```

Expected: local server starts, typically at `http://localhost:3000`.

- [ ] **Step 4: Manual browser verification**

Open `http://localhost:3000` and verify:

- The page title is `NTH Guild | Discord bot quản lý bang hội`.
- The hero contains one visible `h1`: `Quản lý thành viên bang hội ngay trong Discord.`
- The CTA text `Thêm Bot` appears in hero and final CTA.
- The CTA text `Đăng Nhập` appears in header, hero, and final CTA.
- Header navigation contains `Tính năng` and `Quy trình`.
- Feature section shows four cards: `Quản lý thành viên`, `Theo dõi hoạt động`, `Đồng bộ vai trò Discord`, `Báo cáo nhanh cho Bang Chủ`.
- Workflow section shows three steps: `Thêm bot`, `Cấu hình bang hội`, `Theo dõi thành viên`.
- Product mockup uses text labels for member status, not color alone.
- Tab key reaches nav links and CTA links in visual order.
- Focus ring is visible on links/buttons.
- No horizontal scrollbar appears at 375px width.
- Layout remains readable at 375px, 768px, 1024px, and 1440px widths.

- [ ] **Step 5: Check browser console**

In DevTools Console, verify no red runtime errors appear on initial load.

Expected: no red errors.

- [ ] **Step 6: Stop dev server**

Stop the `npm run dev` process with `Ctrl+C`.

- [ ] **Step 7: Commit any verification fixes**

If Step 1–5 required changes, run:

```powershell
git add package.json src/app src/components src/lib
git commit -m @'
fix: polish landing page verification issues

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
'@
```

Expected: commit succeeds only if files changed. If no files changed, skip this commit.

---

### Task 9: Final documentation and status check

**Files:**
- Modify: `docs/superpowers/specs/2026-06-05-nth-guild-landing-page-design.md` only if implementation reveals a necessary spec correction.
- Modify: `docs/superpowers/plans/2026-06-05-nth-guild-landing-page.md` only to mark completed checkboxes during execution.

- [ ] **Step 1: Check git status**

Run:

```powershell
git status --short
```

Expected: no uncommitted implementation files except possibly `plan.txt` if it remains intentionally untracked from before the work.

- [ ] **Step 2: Confirm final build one more time**

Run:

```powershell
npm run build
```

Expected: PASS.

- [ ] **Step 3: Summarize delivery**

Report:

- Landing page implemented with Next.js + Tailwind.
- CTA hrefs remain `#` as approved.
- UI follows UI UX PROMAX: vibrant block-based style, dark gaming palette, visible focus, responsive layout, reduced-motion support.
- Verification commands run and their results.
- Any remaining untracked files, especially `plan.txt` if still present.

---

## Self-Review

### Spec coverage

- Static Next.js + Tailwind MVP: covered by Tasks 1–7.
- Brand `NTH Guild`: covered by Header, Footer, metadata, Hero.
- CTA `Thêm Bot` and `Đăng Nhập` with `#` hrefs: covered by `landing-content.ts`, Header, Hero, CTASection.
- Hero-centric layout with product mockup: covered by Task 5.
- Feature blocks: covered by Task 6.
- Workflow steps: covered by Task 6.
- Final CTA and footer: covered by Tasks 4 and 7.
- UI UX PROMAX color, typography, spacing, focus, reduced motion: covered by Tasks 1–3 and Task 8.
- No backend/OAuth/Discord SDK/forms/pricing/dashboard: preserved by file structure and static content-only implementation.

### Placeholder scan

The plan intentionally uses the word `placeholder` only to describe the approved `#` CTA behavior. There are no TBD/TODO/fill-in-later implementation steps.

### Type consistency

- `ctaLinks`, `navItems`, `features`, `workflowSteps`, and `mockMembers` are defined in `src/lib/landing-content.ts` before use.
- Component names and import paths match the files created in earlier tasks.
- `ButtonLink` variant keys are `primary` and `secondary`, matching all usages.
- `ProductMockup` tone keys are `good` and `warn`, matching `mockMembers`.
