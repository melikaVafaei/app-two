# app-two

دومین اپ محصول — Next.js (App Router, TypeScript).

## نقش این ریپو

- اپ با `basePath` و `assetPrefix` یکتا: **`/app-two`**
- صفحه‌ای که query را می‌خواند (مثلاً `?from=app-one&id=5`) و داده را از API می‌گیرد
- یک صفحه‌ی استریم SSE (`/chat/stream`)
- استفاده از پکیج `shared/core` برای fetch و گارد ۴۰۱ — بدون کد تکراری
- `Dockerfile` با `output: 'standalone'` + workflow ساده‌ی GitHub Actions
  (build → push به ghcr.io → deploy فقط همان کانتینر)

## چرا جدا؟

همان منطق app-one: استقلال کامل دیپلوی و حدود کارِ برنامه‌نویس.
