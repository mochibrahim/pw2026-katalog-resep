import Link from "next/link";
import TombolFavorit from "../../../../components/favorit/TombolFavorit.js";
import UlasanList from "../../../../components/ulasan/UlasanList.js";
import { getMealDetail } from "../../../../lib/themealdb/index.js";

export default async function DetailResepPage({ params }) {
  const { slug } = await params;
  const meal = await getMealDetail(slug);

  if (!meal) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Resep tidak ditemukan
        </h1>
        <p className="mt-3 text-gray-600">
          Resep yang kamu cari tidak tersedia.
        </p>
        <Link
          href="/resep"
          className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"
        >
          Kembali ke Daftar Resep
        </Link>
      </main>
    );
  }

  const ingredients = Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;
    const ingredient = meal[`strIngredient${number}`]?.trim();
    const measure = meal[`strMeasure${number}`]?.trim();

    if (!ingredient) return null;

    return { ingredient, measure };
  }).filter(Boolean);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/resep"
          className="mb-8 inline-block font-semibold text-orange-600 hover:text-orange-700"
        >
          ← Kembali ke Daftar Resep
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="h-72 w-full object-cover sm:h-96"
          />

          <div className="p-6 sm:p-10">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {meal.strMeal}
            </h1>

            <div className="mt-4 flex flex-wrap gap-3">
              {meal.strCategory && (
                <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
                  {meal.strCategory}
                </span>
              )}

              {meal.strArea && (
                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                  {meal.strArea}
                </span>
              )}
            </div>

            <TombolFavorit key={`favorit-${meal.idMeal}`} resepId={meal.idMeal} />

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Bahan-bahan
              </h2>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {ingredients.map((item, index) => (
                  <li
                    key={index}
                    className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700"
                  >
                    <span className="font-medium">
                      {item.ingredient}
                    </span>
                    {item.measure && ` — ${item.measure}`}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Cara Memasak
              </h2>

              <p className="mt-5 whitespace-pre-line leading-8 text-gray-700">
                {meal.strInstructions || "Instruksi memasak belum tersedia."}
              </p>
            </section>

            {meal.strYoutube && (
              <section className="mt-10">
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  Lihat Video Tutorial
                </a>
              </section>
            )}

            <UlasanList key={`ulasan-${meal.idMeal}`} resepId={meal.idMeal} />
          </div>
        </div>
      </div>
    </main>
  );
}