"use client";

import { useState } from "react";

export default function FormProfil({ name, username }) {
  const [form, setForm] = useState({ name, username });
  const [pesan, setPesan] = useState(null);
  const [sibuk, setSibuk] = useState(false);

  async function simpan(event) {
    event.preventDefault();
    setSibuk(true);
    setPesan(null);
    try {
      const res = await fetch("/api/profil", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const hasil = await res.json();
      setPesan(
        res.ok
          ? { ok: true, teks: "Profil berhasil diperbarui." }
          : { ok: false, teks: hasil.error }
      );
    } catch {
      setPesan({ ok: false, teks: "Gagal terhubung ke server." });
    } finally {
      setSibuk(false);
    }
  }

  return (
    <form onSubmit={simpan} className="mt-6 space-y-4 text-gray-800">
      {[["name", "Nama"], ["username", "Username"]].map(([key, label]) => (
        <label key={key} className="block">
          {label}
          <input
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>
      ))}
      <button
        disabled={sibuk}
        className="rounded-lg bg-orange-600 px-5 py-2 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
      >
        Simpan
      </button>
      {pesan && (
        <p role="status" className={pesan.ok ? "text-green-700" : "text-red-600"}>
          {pesan.teks}
        </p>
      )}
    </form>
  );
}
