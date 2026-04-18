import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "求职申请管理看板",
  description: "面向求职季大学生的申请进度管理工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
