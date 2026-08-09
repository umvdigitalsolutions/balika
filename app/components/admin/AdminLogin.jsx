"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!response.ok) {
      setError("That password did not unlock the admin panel.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="min-h-[70vh] bg-[#fcfbf5] px-6 py-16 text-[#404d38]">
      <section className="mx-auto max-w-md rounded-lg border border-[#d9d2b8] bg-white p-6 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5f4f0] text-[#404d38]">
          <LockKeyhole size={22} />
        </div>
        <h1 className="mt-5 text-3xl font-semibold">Balika admin</h1>
        <p className="mt-3 text-sm leading-6 text-[#8c695d]">
          Sign in to manage banners, hero images, categories, product images,
          descriptions, inventory, and prices.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold">Admin password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-12 w-full rounded-lg border border-[#d9d2b8] px-3 text-sm outline-none focus:border-[#404d38]"
              placeholder="Enter password"
              required
            />
          </label>

          {error ? (
            <p className="rounded-lg border border-[#e6b9b2] bg-[#fff2ef] p-3 text-sm text-[#8a2d22]">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#404d38] px-5 text-sm font-semibold text-white transition hover:bg-[#2f3b29] disabled:bg-[#c9ae8e]"
          >
            <LockKeyhole size={18} />
            {loading ? "Signing in..." : "Open admin panel"}
          </button>
        </form>
      </section>
    </main>
  );
}
