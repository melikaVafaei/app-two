// next.config — رفتار پایه‌ی اپ. این فایل ساختنِ اولِ app-one است.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // basePath: همه‌ی مسیرهای این اپ زیر /app-one شروع می‌شوند
  // (برنامه‌نویسِ این پروژه فقط زیرِ این پیشوند کار می‌کند، مثلاً /app-one/notebooks)
  basePath: "/app-two",
  // assetPrefix: فایل‌های استاتیک (css/js) هم باید از /app-one/... سرو شوند
  assetPrefix: "/app-two",

  // پکیج‌های shared (در ریپوی جدای shared) باید ترنسپایل شوند
  transpilePackages: ["@mz/core", "@mz/ui-shared"],

  // خروجیِ مستقل برای داکر (گام ۴، قسمت ۲) — الان بدرد می‌خورد که آماده برگرد
  output: "standalone",
};

export default nextConfig;
