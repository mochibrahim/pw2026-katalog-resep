"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function TombolFavorit({ resepId }) {
  const [status, setStatus] = useState("memuat");
  const [pesan, setPesan] = useState("");
  const [sibuk, setSibuk] = useState(false);

  useEffect(() => {
    fetch("/api/favorit")
      .then(async (res) => {
        if (res.status === 401) return setStatus("tamu");
        if (!res.ok) throw new Error();
        const { data } = await res.json();
        setStatus(data.some((f) => f.resepId === resepId) ? "ya" : "tidak");
      })
      .catch(() => setPesan("Gagal memuat status favorit."));
  }, [resepId]);

  async function ubah() {
    setSibuk(true);
    setPesan("");
    try {
      const res =
        status === "ya"
          ? await fetch(`/api/favorit/${resepId}`, { method: "DELETE" })
          : await fetch("/api/favorit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ resepId }),
            });
      if (!res.ok) throw new Error();
      setStatus(status === "ya" ? "tidak" : "ya");
    } catch {
      setPesan("Gagal menyimpan. Coba lagi.");
    } finally {
      setSibuk(false);
    }
  }

  if (status === "tamu") {
    return (
      <p className="mt-6 text-sm text-gray-600">
        <Link href="/login" className="font-semibold text-orange-600">Login</Link>{" "}
        untuk menyimpan resep ke favorit.
      </p>
    );
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={ubah}
        disabled={sibuk || status === "memuat"}
        className="rounded-lg border border-orange-600 px-5 py-3 font-semibold text-orange-600 hover:bg-orange-50 disabled:opacity-50"
      >
        {status === "ya" ? "♥ Hapus dari Favorit" : "♡ Tambah ke Favorit"}
      </button>
      {pesan && <p role="alert" className="mt-2 text-sm text-red-600">{pesan}</p>}
    </div>
  );
}
