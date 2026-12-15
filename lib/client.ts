// یک ساختنِ کلاینت API در این اپ.
// آدرس سرویس فقط از env می‌آید (قانون). در dev معمولاً از http://localhost/api/v1
// استفاده می‌کنیم ولی اینجا فقط از env می‌خوانیم تا به هیچ host خاصی وصل نباشیم.
import { createServiceClient } from "@mz/core";

// در سمت سرور: از SERVICE_URL (env داخلی) استفاده می‌کنیم
// در سمت کلاینت/مرورگر: از NEXT_PUBLIC_SERVICE_URL (قابل‌دسترس در مرورگر)
const serviceUrl =
  (typeof window === "undefined"
    ? process.env.SERVICE_URL
    : process.env.NEXT_PUBLIC_SERVICE_URL) ?? "";

export const api = createServiceClient({
  serviceUrl,
  basePath: "/app-two",
  // گارد مرکزی: اگر ۴۰۱ بیاید به صفحه‌ی loginِ همین اپ برو
  onUnauthorized: () => {
    if (typeof window !== "undefined") {
      window.location.href = "/app-two/login";
    }
  },
});

export default api;
