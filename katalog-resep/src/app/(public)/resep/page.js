import Link from "next/link";
import { connection } from "next/server";
import { getMeals, getMealsByCategory } from "../../../lib/themealdb/index.js";
import { db } from "../../../lib/prisma.js";

const { Category } = db.orm.public;

export default async function ResepPage({ searchParams }) {
  await connection();

  const params = await searchParams;
  const keyword = params?.q || "";
  const category = params?.kategori || "";

  let kategoriDatabase = [];
  let resepDatabase = [];
  let safeMeals = [];

  try {
    kategoriDatabase = await Category.where({}).all();

    resepDatabase = await db.orm.public.Recipe
      .where({})
      .include("category")
      .all();
  } catch (error) {
    console.error("Gagal mengambil data database:", error);
  }

  try {
    safeMeals = category
      ? await getMealsByCategory(category)
      : await getMeals(keyword);
  } catch (error) {
    console.error("Gagal mengambil resep TheMealDB:", error);
  }

  const resepAdmin = resepDatabase
    .filter((item) => {
      const cocokKategori =
        !category || item.category?.name === category;

      const cocokKeyword =
        !keyword ||
        item.title.toLowerCase().includes(keyword.toLowerCase());

      return cocokKategori && cocokKeyword;
    })
    .map((item) => ({
      idMeal: `db-${item.id}`,
      strMeal: item.title,
      strMealThumb: item.imageUrl || "",
      strCategory: item.category?.name || "",
    }));

  const resepEksternal = safeMeals.filter((meal) => {
    const cocokKeyword =
      !keyword ||
      meal.strMeal.toLowerCase().includes(keyword.toLowerCase());

    return !category && cocokKeyword;
  });

  const meals = [...resepAdmin, ...resepEksternal];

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

        <form action="/resep" method="GET" className="mb-10">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              name="q"
              defaultValue={keyword}
              placeholder="Cari nama makanan..."
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Cari Resep
            </button>
          </div>

          <div className="mt-6">
            <label
              htmlFor="kategori"
              className="mb-2 block font-medium text-gray-700"
            >
              Filter kategori
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                id="kategori"
                name="kategori"
                defaultValue={category}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none sm:max-w-sm"
              >
                <option value="">Semua kategori</option>
                {kategoriDatabase.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="rounded-lg bg-gray-800 px-6 py-3 font-medium text-white hover:bg-gray-700"
              >
                Terapkan
              </button>
            </div>
          </div>
        </form>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Daftar Resep
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Ditemukan {meals.length} resep.
          </p>
        </div>

        {meals.length === 0 ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800">
              Resep tidak ditemukan
            </h3>
            <p className="mt-2 text-gray-500">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>
            <Link
              href="/resep"
              className="mt-5 inline-block font-semibold text-orange-600 hover:text-orange-700"
            >
              Tampilkan semua resep
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {meals.map((meal) => (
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
                    <div className="flex h-52 items-center justify-center bg-orange-50">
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