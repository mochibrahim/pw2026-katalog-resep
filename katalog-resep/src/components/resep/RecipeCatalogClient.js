
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function RecipeCatalogClient({
  apiMeals = [],
  initialKeyword = "",
  initialCategory = "",
}) {
  const [adminMeals, setAdminMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState(initialKeyword);
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function ambilData() {
      try {
        const [responseResep, responseKategori] = await Promise.all([
          fetch("/api/resep"),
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

        const dataResep = (hasilResep.data || []).map((item) => ({
          idMeal: `db-${item.id}`,
          strMeal: item.title,
          strMealThumb: item.imageUrl || "",
          strCategory: item.category?.name || "",
          isAdminRecipe: true,
        }));

        setAdminMeals(dataResep);
        setCategories(hasilKategori.data || []);
      } catch (error) {
        console.error("Gagal mengambil data katalog:", error);
      } finally {
        setLoading(false);
      }
    }

    ambilData();
  }, []);

  const allMeals = useMemo(() => {
    return [...adminMeals, ...apiMeals];
  }, [adminMeals, apiMeals]);

  const filteredMeals = allMeals.filter((meal) => {
    const matchKeyword = (meal.strMeal || "")
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchCategory =
      !category || meal.strCategory === category;

    return matchKeyword && matchCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Jelajahi Resep
          </h1>
          <p className="mt-3 text-gray-600">
            Temukan inspirasi masakan favoritmu.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Cari nama makanan..."
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500"
            />

            <button
              type="button"
              onClick={() => setKeyword("")}
              className="rounded-lg bg-gray-800 px-7 py-3 font-semibold text-white hover:bg-gray-700"
            >
              Reset pencarian
            </button>
          </div>

          <div className="mt-6">
            <label
              htmlFor="kategori"
              className="mb-2 block font-medium text-gray-700"
            >
              Filter kategori
            </label>

            <select
              id="kategori"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none sm:max-w-sm"
            >
              <option value="">Semua kategori</option>

              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Daftar Resep
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Ditemukan {filteredMeals.length} resep.
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <p className="text-gray-500">Memuat daftar resep...</p>
          </div>
        ) : filteredMeals.length === 0 ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800">
              Resep tidak ditemukan
            </h3>
            <p className="mt-2 text-gray-500">
              Coba kata kunci atau kategori lainnya.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMeals.map((meal) => (
              <Link
                key={meal.idMeal}
                href={`/resep/${meal.idMeal}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  {meal.strMealThumb ? (
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-orange-50 text-5xl">
                      Tidak ada gambar
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="line-clamp-2 font-bold text-gray-900">
                    {meal.strMeal}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {meal.strCategory}
                  </p>

                  {meal.isAdminRecipe && (
                    <span className="mt-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                      Resep Admin
                    </span>
                  )}

                  <p className="mt-3 font-semibold text-orange-600">
                    Lihat Detail Resep →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
