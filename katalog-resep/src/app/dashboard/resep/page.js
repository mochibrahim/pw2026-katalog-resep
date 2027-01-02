
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DaftarResepPage() {
  const [resep, setResep] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [pesan, setPesan] = useState("");

  async function ambilResep() {
    try {
      setLoading(true);

      const response = await fetch("/api/resep");
      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.error || "Gagal mengambil data resep.");
      }

      setResep(hasil.data || []);
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function hapusResep(id) {
    const yakin = window.confirm("Yakin ingin menghapus resep ini?");
    if (!yakin) return;

    try {
      const response = await fetch(`/api/resep/${id}`, {
        method: "DELETE",
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.error || "Gagal menghapus resep.");
      }

      setPesan(hasil.message);
      await ambilResep();
    } catch (error) {
      setPesan(error.message);
    }
  }

  useEffect(() => {
    ambilResep();
  }, []);

  const resepTampil = resep.filter((item) =>
    item.title?.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Daftar Resep
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Kelola seluruh resep yang tersedia di aplikasi.
          </p>
        </div>

        <Link
          href="/dashboard/resep/tambah"
          className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
        >
          + Tambah Resep
        </Link>
      </div>

      <div className="mb-5">
        <input
          type="text"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Cari nama resep..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900 md:max-w-md"
        />
      </div>

      {pesan && (
        <p className="mb-4 rounded-lg bg-gray-100 p-3 text-sm text-gray-700">
          {pesan}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <p className="p-6 text-sm text-gray-500">Memuat data resep...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">No.</th>
                <th className="px-5 py-4">Nama Resep</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {resepTampil.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-5 py-8 text-center text-gray-500">
                    Belum ada data resep.
                  </td>
                </tr>
              ) : (
                resepTampil.map((item, index) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4">{index + 1}</td>
                    <td className="px-5 py-4 font-medium text-gray-900">
                      {item.title}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {item.category?.name || "-"}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/dashboard/resep/${item.id}/edit`}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => hapusResep(item.id)}
                          className="font-medium text-red-600 hover:underline"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
