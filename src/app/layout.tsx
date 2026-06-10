/**
 * 根布局 — 全站共享的 HTML 骨架
 *
 * 职责：
 *   - 导出全局 metadata（标题模板、描述、关键词、OpenGraph、robots）
 *   - 引入全局样式 globals.css
 *   - 渲染 Header + Footer，children 插入中间
 *   - 开发环境下挂载 react-dev-inspector
 *
 * 注意：
 *   - metadata 只能在服务端组件中导出，因此本文件不能加 "use client"
 *   - Header 因包含交互状态已作为客户端组件单独引入
 */
import type { Metadata } from "next";
import { Inspector } from "react-dev-inspector";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "YGTQ Sports - Premium Pickleball, Ice Hockey & Beach Tennis Equipment",
    template: "%s | YGTQ Sports",
  },
  description:
    "Beijing Yuguo Tianqi Trading Co., Ltd. - Professional manufacturer and global supplier specializing in premium Pickleball, Ice Hockey, Beach Tennis equipment and sports accessories.",
  keywords: [
    "Pickleball Paddle",
    "Ice Hockey Stick",
    "Beach Tennis Racket",
    "Sports Equipment",
    "Wholesale Sports Gear",
    "YGTQ Sports",
    "Beijing Yuguo Tianqi",
    "OEM Sports Equipment",
  ],
  authors: [
    { name: "Beijing Yuguo Tianqi Trading Co., Ltd." },
  ],
  openGraph: {
    title: "YGTQ Sports - Premium Sports Equipment Supplier",
    description:
      "Professional manufacturer and global supplier of Pickleball, Ice Hockey, Beach Tennis equipment.",
    locale: "en_US",
    type: "website",
    siteName: "YGTQ Sports",
    url: "https://tianqifactory.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === "DEV";

  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        {isDev && <Inspector />}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
