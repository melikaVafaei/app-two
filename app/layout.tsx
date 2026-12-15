// layout پایه — html/body و تزریق فونت‌ها
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "app-two",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa">
      <body>{children}</body>
    </html>
  );
}
