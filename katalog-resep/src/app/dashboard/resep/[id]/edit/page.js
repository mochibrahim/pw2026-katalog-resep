
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function EditResepPage() {
  const { id } = useParams();
  const router = useRouter();

  const [kategori, setKategori] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    instructions: "",
    imageUrl: "",
    categoryId: "",
  });

  const [loading, setLoading] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    async function ambilData() {
      try {
        const [responseResep, responseKategori] = await Promise.all([
          fetch(`/api/resep/${id}`),
          fetch("/api/kategori"),
        ]);

        const hasilResep = await responseResep.json();
        const hasilKategori = await responseKategori.json();

        if (!responseResep.ok) {
          throw new Error(hasilResep.error || "Gagal mengambil resep.");
        }

        if (!responseKategori.ok) {
          throw new Error(hasilKategori.error || "Gagal mengambil kategori.");
        }

        const data = hasilResep.data;

        setForm({
          title: data.title || "",
          description: data.description || "",
          instructions: data.instructions || "",
          imageUrl: data.imageUrl || "",
          categoryId: String(data.categoryId || ""),
        });

        setKategori(hasilKategori.data || []);
      } catch (error) {
        setPesan(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) ambilData();
  }, [id]);

  function ubahForm(event) {
    const { name, value } = event.target;

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }));
  }

  async function simpanPerubahan(event) {
    event.preventDefault();
    setMenyimpan(true);
    setPesan("");

    try {
      const response = await fetch(`/api/resep/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.error || "Gagal memperbarui resep.");
      }

      router.push("/dashboard/resep");
      router.refresh();
    } catch (error) {
      setPesan(error.message);
    } finally {
      setMenyimpan(false);
    }
  }

  if (loading) {
    return <p className="p-8 text-sm text-gray-500">Memuat data resep...</p>;
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <Link
          href="/dashboard/resep"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Kembali ke daftar resep
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Edit Resep
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Perbarui informasi resep yang sudah tersedia.
        </p>
      </div>

      <form
        onSubmit={simpanPerubahan}
        className="max-w-3xl space-y-5 rounded-xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Nama Resep *
          </label>
          <input
            name="title"
            value={form.title}
            onChange={ubahForm}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Kategori *
          </label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={ubahForm}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
          >
            <option value="">Pilih kategori</option>
            {kategori.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Deskripsi
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={ubahForm}
            rows="3"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Instruksi Memasak *
          </label>
          <textarea
            name="instructions"
            value={form.instructions}
            onChange={ubahForm}
            required
            rows="7"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            URL Gambar
          </label>
          <input
            type="url"
            name="imageUrl"
            value={form.imageUrl}
            onChange={ubahForm}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
            placeholder="https://contoh.com/gambar-resep.jpg"
          />
        </div>

        {pesan && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {pesan}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={menyimpan}
            className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
          >
            {menyimpan ? "Menyimpan..." : "Simpan Perubahan"}
          </button>

          <Link
            href="/dashboard/resep"
            className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Batal
          </Link>
        </div>
      </form>
    </div>
  );
}
