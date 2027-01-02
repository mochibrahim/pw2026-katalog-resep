"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "../../lib/auth-client.js";

const input = "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2";

export default function FormAuth({ mode }) {
  const daftar = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [sibuk, setSibuk] = useState(false);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function kirim(event) {
    event.preventDefault();
    setSibuk(true);
    setError("");

    const { name, email, password } = form;
    const hasil = daftar
      ? await authClient.signUp.email({ name, email, password })
      : await authClient.signIn.email({ email, password });

    if (hasil.error) {
      setError(hasil.error.message || "Gagal. Coba lagi.");
      setSibuk(false);
      return;
    }
    // Muat ulang penuh supaya navbar dan halaman memakai sesi terbaru.
    window.location.assign("/profil");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-gray-800 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-gray-900">
          {daftar ? "Daftar" : "Masuk"}
        </h1>
        <form onSubmit={kirim} className="mt-6 space-y-4">
          {daftar && (
            <label className="block">
              Nama
              <input name="name" value={form.name} onChange={ubah} required className={input} />
            </label>
          )}
          <label className="block">
            Email
            <input type="email" name="email" value={form.email} onChange={ubah} required className={input} />
          </label>
          <label className="block">
            Password
            <input type="password" name="password" value={form.password} onChange={ubah} required minLength={8} className={input} />
          </label>
          {error && <p role="alert" className="text-red-600">{error}</p>}
          <button disabled={sibuk} className="w-full rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-50">
            {daftar ? "Daftar" : "Masuk"}
          </button>
        </form>
        <p className="mt-4 text-sm">
          {daftar ? "Sudah punya akun? " : "Belum punya akun? "}
          <Link href={daftar ? "/login" : "/register"} className="font-semibold text-orange-600">
            {daftar ? "Masuk" : "Daftar"}
          </Link>
        </p>
      </div>
    </main>
  );
}
