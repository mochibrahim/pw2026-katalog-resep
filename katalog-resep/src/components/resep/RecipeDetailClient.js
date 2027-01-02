
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import TombolFavorit from "../favorit/TombolFavorit.js";
import UlasanList from "../ulasan/UlasanList.js";

export default function RecipeDetailClient({ slug, apiMeal }) {
  const [adminMeal, setAdminMeal] = useState(null);
  const [ready, setReady] = useState(false);

  const isAdminRecipe = slug.startsWith("db-");
  const databaseId = isAdminRecipe ? slug.replace("db-", "") : null;

  useEffect(() => {
    if (!isAdminRecipe) {
      setReady(true);
      return;
    }

    async function ambilDetailResep() {
      try {
        const response = await fetch(`/api/resep/${databaseId}`);
        const hasil = await response.json();

        if (!response.ok) {
          throw new Error(hasil.error || "Gagal mengambil detail resep.");
        }

        setAdminMeal(hasil.data || null);
      } catch (error) {
        console.error("Gagal mengambil resep admin:", error);
        setAdminMeal(null);
      } finally {
        setReady(true);
      }
    }

    ambilDetailResep();
  }, [isAdminRecipe, databaseId]);

  const meal = isAdminRecipe ? adminMeal : apiMeal;

  if (!ready) {
    return (
      <main className="min-h-screen p-10 text-center">
        Memuat detail resep...
      </main>
    );
  }

  if (!meal) {
    return (
      <main className="min-h-screen p-10 text-center">
        <h1 className="text-2xl font-bold">Resep tidak ditemukan</h1>
        <Link href="/resep" className="mt-5 inline-block text-orange-600">
          Kembali ke daftar resep
        </Link>
      </main>
    );
  }

  const recipeId = isAdminRecipe ? `db-${meal.id}` : meal.idMeal;

  const name = isAdminRecipe ? meal.title : meal.strMeal;
  const image = isAdminRecipe ? meal.imageUrl : meal.strMealThumb;
  const category = isAdminRecipe
    ? meal.category?.name
    : meal.strCategory;

  const ingredients = isAdminRecipe
    ? (meal.ingredients || []).map((item) => {
        const ingredientName = item.ingredient?.name || item.name || "";
        const quantity = item.quantity || "";

        return quantity
          ? `${ingredientName} — ${quantity}`
          : ingredientName;
      }).filter(Boolean)
    : Array.from({ length: 20 }, (_, index) => {
        const number = index + 1;
        const ingredient = meal[`strIngredient${number}`]?.trim();
        const measure = meal[`strMeasure${number}`]?.trim();

        if (!ingredient) return null;

        return measure ? `${ingredient} — ${measure}` : ingredient;
      }).filter(Boolean);

  const instructions = isAdminRecipe
    ? meal.instructions || ""
    : meal.strInstructions || "";

  const description = isAdminRecipe
    ? meal.description || ""
    : "";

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
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-72 w-full object-cover sm:h-96"
            />
          ) : (
            <div className="flex h-72 items-center justify-center bg-orange-50 text-6xl">
              🍽️
            </div>
          )}

          <div className="p-6 sm:p-10">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {name}
            </h1>

            <div className="mt-4 flex flex-wrap gap-3">
              {category && (
                <span className="rounded-full bg-orange-100 px-4 py-2 text-sm text-orange-700">
                  {category}
                </span>
              )}

              {isAdminRecipe && (
                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                  Resep Admin
                </span>
              )}

              {!isAdminRecipe && meal.strArea && (
                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                  {meal.strArea}
                </span>
              )}
            </div>

            <div className="mt-5">
              <TombolFavorit
                key={`favorit-${recipeId}`}
                resepId={recipeId}
              />
            </div>

            {description && (
              <section className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900">
                  Deskripsi Resep
                </h2>
                <p className="mt-4 whitespace-pre-line leading-8 text-gray-700">
                  {description}
                </p>
              </section>
            )}

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Bahan-bahan
              </h2>

              {ingredients.length > 0 ? (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {ingredients.map((item, index) => (
                    <li
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-gray-500">
                  Bahan-bahan belum ditambahkan oleh admin.
                </p>
              )}
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Cara Memasak
              </h2>

              {instructions ? (
                <ol className="mt-5 space-y-4">
                  {instructions
                    .split("\n")
                    .map((step) => step.trim())
                    .filter(Boolean)
                    .map((step, index) => (
                      <li key={index} className="flex gap-3 text-gray-700">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                          {index + 1}
                        </span>
                        <p className="whitespace-pre-line leading-7">
                          {step.replace(/^\d+[\.\)]\s*/, "")}
                        </p>
                      </li>
                    ))}
                </ol>
              ) : (
                <p className="mt-4 text-gray-500">
                  Langkah memasak belum ditambahkan oleh admin.
                </p>
              )}
            </section>

            {!isAdminRecipe && meal.strYoutube && (
              <section className="mt-10">
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
                >
                  Lihat Video Tutorial
                </a>
              </section>
            )}

            <section className="mt-10">
              <UlasanList
                key={`ulasan-${recipeId}`}
                resepId={recipeId}
              />
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
