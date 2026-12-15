# ============================================================
#  Dockerfile اپ‌های zone (مثال: app-one)
#
#  خروجی  standalone  از Next.js: پیوندهای shared خودش را دارد،
#  پس برای اجرا فقط نیاز به node + یک فایل server.js داریم.
#  (build را در خود Dockerfile انجام می‌دهیم — بدون منطق در YAML.)
#
#  کنتکستِ build = ریشه‌ی mz-lab، تا shared در کنار app قرار گیرد؟
#  (زیرا package.json اپ با file: به ../shared/core اشاره می‌کند)
# ============================================================

# ---------- مرحله ۱: build ----------
FROM node:22-alpine AS builder
WORKDIR /app

# آجرهای مشترک را از کنتکست (ریشهی mz-lab) می‌آوریم → /app/shared
# تا وقتی app در /app/app-one است، file:../shared/core معتبر باشد
COPY shared/core ./shared/core
COPY shared/ui-shared ./shared/ui-shared

# package.json و قفلِ app را تنها می‌آوریم و نصب می‌کنیم
# (npm ci = نصبِ دقیق از همان نسخه‌های قفل‌شده در package-lock)
COPY app-two/package.json app-two/package-lock.json ./app-two/
RUN cd app-two && npm ci

# سورس کامل اپ را کپی و build می‌کنیم
COPY app-two/ ./app-two/

# آدرس سرویس — در build به env می‌رسد (قانون: آدرس از env).
#  - NEXT_PUBLIC_SERVICE_URL: برای مرورگر است و در build در bundle می‌رود
#  - SERVICE_URL: برای اجرای SSR/پریرندر next است (هم‌گام‌نبودنش باعث خطا می‌شود)
#  مقدار پیش‌فرض محلی است؛ در پروداکشن با build-arg جایگزین می‌شود.
ARG SERVICE_URL=http://localhost/api/v1
ENV SERVICE_URL=$SERVICE_URL
ARG NEXT_PUBLIC_SERVICE_URL=http://localhost/api/v1
ENV NEXT_PUBLIC_SERVICE_URL=$NEXT_PUBLIC_SERVICE_URL
RUN cd app-two && npm run build

# ---------- مرحله ۲: runtime ----------
# خروجی standalone: Next خودش node_modules و پیوندهای shared را تریسِس کرده
# و داخل /app/app-two/.next/standalone می‌گذارد. فقط همین را برمی‌داریم.
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/app-two/.next/standalone ./
COPY --from=builder /app/app-two/.next/static ./.next/static

# رادارِ publish نمیکنیم؛ دروازه (Traefik) داخل شبکه edge به همین پورت می‌رود
EXPOSE 3000

# داخل ظرف داکر listen روی همهٔ interfaceها
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# standalone: اجرای مستقیم با node، نه next start
CMD ["node", "server.js"]
