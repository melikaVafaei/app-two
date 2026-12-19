// Base layout — wraps the app in MzProvider (base); the app only calls base.
import type { Metadata } from "next";
import { MzProvider } from "@mz/ui-shared";
import "./globals.css";

export const metadata: Metadata = {
  title: "app-two",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa">
      <body>
        <MzProvider>{children}</MzProvider>
      </body>
    </html>
  );
}
