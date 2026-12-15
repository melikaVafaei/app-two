// صفحه‌ی login ساده — POST به دروازه‌ی mock-api برای گرفتن سشن (کوکی)
"use client";

import { useState } from "react";
import { AppFrame } from "@mz/ui-shared";

const SERVICE_URL = process.env.NEXT_PUBLIC_SERVICE_URL ?? "http://localhost/api/v1";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${SERVICE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) throw new Error("login failed");
      // سشن ساخته شد (کوکی httpOnly)؛ به صفحه‌ی اصلیِ همین اپ برگرد
      window.location.href = "/app-two/";
    } catch {
      setError("نام کاربری یا رمز اشتباه است");
    }
  }

  return (
    <AppFrame brand="app-two">
      <h1>ورود</h1>
      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 300 }}>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="نام کاربری" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="رمز" required />
        <button type="submit">ورود</button>
        {error ? <p style={{ color: "#c53030" }}>{error}</p> : null}
      </form>
    </AppFrame>
  );
}
