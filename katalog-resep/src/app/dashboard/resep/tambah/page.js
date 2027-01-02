
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TambahResepPage() {
  const router = useRouter();

  const [kategori, setKategori] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    instructions: "",
    imageUrl: "",
    categoryId: "",
  });

  const [ingredients, setIngredients] = useState([
    { name: "", quantity: "" },
  ]);

  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    async function ambilKategori() {
      try {
        const response = await fetch("/api/kategori");
        const hasil = await response.json();

        if (!response.ok) {
          throw new Error(hasil.error || "Gagal mengambil kategori.");
        }

        setKategori(hasil.data || []);
      } catch (error) {
        setPesan(error.message);
      }
    }

    ambilKategori();
  }, []);

  function ubahForm(event) {
    const { name, value } = event.target;

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }));
  }

  function ubahBahan(index, field, value) {
    setIngredients((sebelumnya) =>
      sebelumnya.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  function tambahBahan() {
    setIngredients((sebelumnya) => [
      ...sebelumnya,
      { name: "", quantity: "" },
    ]);
  }

  function hapusBahan(index) {
    setIngredients((sebelumnya) =>
      sebelumnya.filter((_, i) => i !== index)
    );
  }

  async function simpanResep(event) {
    event.preventDefault();
    setLoading(true);
    setPesan("");

    const bahanTerisi = ingredients.filter(
      (item) => item.name.trim() && item.quantity.trim()
    );

    if (bahanTerisi.length === 0) {
      setPesan("Tambahkan minimal satu bahan beserta takarannya.");
      setLoading(false);
      return;
    }

    if (bahanTerisi.length !== ingredients.length) {
      setPesan("Lengkapi nama dan takaran semua bahan.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/resep", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          ingredients: bahanTerisi,
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.error || "Gagal menyimpan resep.");
      }

      router.push("/dashboard/resep");
      router.refresh();
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500";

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
          Tambah Resep
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Masukkan informasi resep dan bahan-bahan yang diperlukan.
        </p>
      </div>

      <form
        onSubmit={simpanResep}
        className="max-w-3xl space-y-6 rounded-xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Nama Resep
          </label>
          <input
            name="title"
            value={form.title}
            onChange={ubahForm}
            required
            placeholder="Contoh: Ayam Goreng"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Deskripsi
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={ubahForm}
            rows={3}
            placeholder="Deskripsi singkat resep..."
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Kategori
          </label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={ubahForm}
            required
            className={inputClass}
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
            URL Gambar
          </label>
          <input
            name="imageUrl"
            type="url"
            value={form.imageUrl}
            onChange={ubahForm}
            placeholder="https://contoh.com/gambar.jpg"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Instruksi Memasak
          </label>
          <textarea
            name="instructions"
            value={form.instructions}
            onChange={ubahForm}
            rows={6}
            required
            placeholder="Tuliskan langkah-langkah memasak..."
            className={inputClass}
          />
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Bahan-bahan
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Masukkan nama bahan dan jumlah atau takarannya.
              </p>
            </div>

            <button
              type="button"
              onClick={tambahBahan}
              className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
            >
              + Tambah Bahan
            </button>
          </div>

          <div className="space-y-3">
            {ingredients.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row"
              >
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-medium text-gray-500">
                    Nama bahan
                  </label>
                  <input
                    value={item.name}
                    onChange={(event) =>
                      ubahBahan(index, "name", event.target.value)
                    }
                    placeholder="Contoh: Ayam"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="flex-1">
                  <label className="mb-1 block text-xs font-medium text-gray-500">
                    Jumlah / takaran
                  </label>
                  <input
                    value={item.quantity}
                    onChange={(event) =>
                      ubahBahan(index, "quantity", event.target.value)
                    }
                    placeholder="Contoh: 500 gram"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => hapusBahan(index)}
                    disabled={ingredients.length === 1}
                    className="rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {pesan && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {pesan}
          </div>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5">
          <Link
            href="/dashboard/resep"
            className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Batal
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan Resep"}
          </button>
        </div>
      </form>
    </div>
  );
}
