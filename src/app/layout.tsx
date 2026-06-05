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
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${chakraPetch.variable} ${russoOne.variable}`}>
      <body>{children}</body>
    </html>
  );
}
