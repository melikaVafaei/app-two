
"use client";

import { useEffect, useState } from "react";
import { AppFrame, useSession, useMzEvent } from "@mz/ui-shared";
import { api, taskManager, messenger } from "../lib/client";

type Notebook = { id: number; title: string; updatedAt: string };
type Svc = { service: string; items: unknown[] };

export default function Home() {
  const { user: user, loading: sessionLoading } = useSession(); // base hook → /v1/me
  const greet = useMzEvent("greeting"); // child→parent
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);
  const [svc, setSvc] = useState<Svc[]>([]);
  const [svcLoading, setSvcLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ notebooks: Notebook[] }>("/notebooks")
      .then((r) => setNotebooks(r.notebooks))
      .catch(() => {
      })
      .finally(() => setLoading(false));

    // microservice pattern: each service is defined relative to itself, gateway routes it
    Promise.all([
      taskManager.get<Svc>("/"),
      messenger.get<Svc>("/"),
    ])
      .then(([t, m]) => setSvc([t, m]))
      .catch(() => {
      })
      .finally(() => setSvcLoading(false));
  }, []);

  return (
    <AppFrame brand="app-two" basePath="/app-two">
      <div style={{ background: "#fbcfe8", borderRadius: 12, padding: 20, minHeight: "60vh" }}>
        <div style={{ background: "#ec4899", color: "#fff", borderRadius: 8, padding: "6px 12px", marginBottom: 12 }}>
          نسخه‌ی صورتی — این تغییر فقط در <strong>app-two</strong> است
        </div>
        <h1 style={{ color: "#831843" }}>
          {sessionLoading ? "در حال خواندن…" : `سلام ${user?.username ?? ""} 👋`}
        </h1>
        <div style={{ marginBottom: 12 }}>
          <button
            type="button"
            onClick={() => greet.emit({ from: "app-two", msg: "سلام از اپ دو 💗" })}
            style={{ background: "#9d174d", color: "#fff", border: 0, borderRadius: 6, padding: "8px 14px", cursor: "pointer" }}
          >
            فرستادن پیام به والد (هدر بیس)
          </button>
          {greet.payload ? <span style={{ marginInlineStart: 10 }}>والد دریافت کرد: «{greet.payload.msg}»</span> : null}
        </div>
        <h2 style={{ color: "#831843" }}>یادداشت‌های من</h2>
        {loading ? <p>در حال بارگذاری…</p> : null}
        <ul>
          {notebooks.map((n) => (
            <li key={n.id}>
              {n.title}{" "}
              <span style={{ color: "#666" }}>
                {new Date(n.updatedAt).toLocaleDateString("fa-IR")}
              </span>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f0abfc", borderRadius: 8, padding: 12 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#701a75" }}>سرویس‌ها (الگوی createInstance — مستقیم از پروکسی مرکزی)</p>
          {svcLoading ? <p>در حال بارگذاری سرویس‌ها…</p> : null}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {svc.map((s) => (
              <div key={s.service} style={{ border: "1px solid #ddd", borderRadius: 6, padding: 8 }}>
                <strong>{s.service}</strong>
                <div style={{ fontSize: 13, color: "#555" }}>
                  {s.items.map((it: any, i: number) => JSON.stringify(it)).join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p>
          <a href="/app-one" style={{ color: "#9d174d" }}>
            برو به اپ یک
          </a>
        </p>
      </div>
    </AppFrame>
  );
}
