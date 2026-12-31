"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const KOSONG = { rating: 5, komentar: "" };

export default function UlasanList({ resepId }) {
  const [ulasan, setUlasan] = useState([]);
  const [login, setLogin] = useState(false);
  const [memuat, setMemuat] = useState(true);
  const [form, setForm] = useState(KOSONG);
  const [editId, setEditId] = useState(null);
  const [pesan, setPesan] = useState("");
  const [sibuk, setSibuk] = useState(false);

  const muat = useCallback(
    () =>
      fetch(`/api/ulasan?resep=${resepId}`)
        .then(async (res) => {
          if (!res.ok) throw new Error();
          const hasil = await res.json();
          setUlasan(hasil.data);
          setLogin(hasil.login);
        })
        .catch(() => setPesan("Gagal memuat ulasan."))
        .finally(() => setMemuat(false)),
    [resepId]
  );

  useEffect(() => {
    muat();
  }, [muat]);

  async function kirim(url, method, body) {
    setSibuk(true);
    setPesan("");
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body && JSON.stringify(body),
      });
      if (!res.ok) {
        const hasil = await res.json().catch(() => ({}));
        setPesan(hasil.error || "Gagal menyimpan ulasan.");
        return;
      }
      setForm(KOSONG);
      setEditId(null);
      await muat();
    } catch {
      setPesan("Gagal terhubung ke server.");
    } finally {
      setSibuk(false);
    }
  }

  function simpan(event) {
    event.preventDefault();
    if (editId) kirim(`/api/ulasan/${editId}`, "PATCH", form);
    else kirim("/api/ulasan", "POST", { resepId, ...form });
  }

  const sudahMengulas = ulasan.some((u) => u.milikSaya);
  const rata = ulasan.length
    ? (ulasan.reduce((total, u) => total + u.rating, 0) / ulasan.length).toFixed(1)
    : null;

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-gray-900">Ulasan</h2>
      {rata && (
        <p className="mt-2 text-gray-600">★ {rata} dari {ulasan.length} ulasan</p>
      )}

      {!memuat && !login && (
        <p className="mt-4 text-sm text-gray-600">
          <Link href="/login" className="font-semibold text-orange-600">Login</Link>{" "}
          untuk memberi ulasan.
        </p>
      )}

      {login && (!sudahMengulas || editId) && (
        <form onSubmit={simpan} className="mt-4 space-y-3 text-gray-800">
          <label className="block">
            Rating
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              className="ml-3 rounded-lg border border-gray-300 px-3 py-2"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="block">
            Komentar
            <textarea
              value={form.komentar}
              onChange={(e) => setForm({ ...form, komentar: e.target.value })}
              required
              minLength={3}
              maxLength={500}
              rows={3}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </label>
          <button
            disabled={sibuk}
            className="rounded-lg bg-orange-600 px-5 py-2 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
          >
            {editId ? "Simpan Perubahan" : "Kirim Ulasan"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => { setEditId(null); setForm(KOSONG); }}
              className="ml-3 text-gray-600"
            >
              Batal
            </button>
          )}
        </form>
      )}

      {pesan && <p role="alert" className="mt-3 text-sm text-red-600">{pesan}</p>}

      {memuat ? (
        <p className="mt-4 text-gray-600">Memuat ulasan...</p>
      ) : ulasan.length === 0 ? (
        <p className="mt-4 text-gray-600">Belum ada ulasan.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {ulasan.map((u) => (
            <li key={u.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-700">
              <p className="font-semibold">{u.nama} · ★ {u.rating}</p>
              <p className="mt-1 whitespace-pre-line break-words">{u.komentar}</p>
              {u.milikSaya && (
                <div className="mt-2 flex gap-4 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => { setEditId(u.id); setForm({ rating: u.rating, komentar: u.komentar }); }}
                    className="text-orange-600"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    disabled={sibuk}
                    onClick={() => confirm("Hapus ulasan ini?") && kirim(`/api/ulasan/${u.id}`, "DELETE")}
                    className="text-red-600"
                  >
                    Hapus
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
