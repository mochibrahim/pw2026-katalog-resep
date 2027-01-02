
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getMealDetail } from "../../../../lib/themealdb/index.js";
import RecipeDetailClient from "../../../../components/resep/RecipeDetailClient.js";

async function DetailResepContent({ params }) {
  const { slug } = await params;

  // Resep dengan awalan db- berasal dari database Admin.
  // Detailnya akan diambil oleh RecipeDetailClient.
  let meal = null;

  if (!slug.startsWith("db-")) {
    try {
      meal = await getMealDetail(slug);
    } catch (error) {
      console.error("Gagal mengambil detail resep:", error);
      notFound();
    }

    if (!meal) {
      notFound();
    }
  }

  return (
    <RecipeDetailClient
      slug={slug}
      apiMeal={meal}
    />
  );
}

export default function DetailResepPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[60vh] items-center justify-center bg-gray-50">
          <p className="text-gray-500">Memuat detail resep...</p>
        </main>
      }
    >
      <DetailResepContent params={params} />
    </Suspense>
  );
}
