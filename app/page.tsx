// صفحه‌ی اصلی app-one — «کلاینت»: یادداشت‌ها را با core از دروازه می‌گیرد
// و داخل AppFrame + UserMenu از ui-shared نشان می‌دهد.
// مرورگر کوکی sessionId را همراه fetch می‌فرستد؛ اگر ۴۰۱ بیاید، گارد مرکزی
// (lib/client.ts) به /app-one/login می‌فرستد.
"use client";

import { useEffect, useState } from "react";
import { AppFrame, UserMenu } from "@mz/ui-shared";
import { api } from "../lib/client";

type Notebook = { id: number; title: string; updatedAt: string };

export default function Home() {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ notebooks: Notebook[] }>("/v1/notebooks")
      .then((r) => setNotebooks(r.notebooks))
      .catch(() => {
        /* گارد مرکزی ۴۰۱ در lib/client.ts هدایت را انجام می‌دهد */
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppFrame
      brand="app-two"
      basePath="/app-two"
      user={<UserMenu username="آرین" />}
    >
      <h1>یادداشت‌های من</h1>
      {loading ? <p>در حال بارگذاری…</p> : null}
      <ul>
        {notebooks.map((n) => (
          <li key={n.id}>
            {n.title}{" "}
            <span style={{ color: "#888" }}>
              {new Date(n.updatedAt).toLocaleDateString("fa-IR")}
            </span>
          </li>
        ))}
      </ul>
      <p>
        <a href="/app-two?from=app-one&id=5" style={{ color: "#2b6cb0" }}>
          برو به اپ دو (از app-one)
        </a>
      </p>
    </AppFrame>
  );
}
