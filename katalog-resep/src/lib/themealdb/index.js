
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealDB(endpoint) {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Gagal mengambil data dari TheMealDB");
  }

  return response.json();
}

// Menampilkan resep awal dari kategori Seafood.
export async function getMeals(search = "") {
  if (!search.trim()) {
    return getMealsByCategory("Seafood");
  }

  const params = new URLSearchParams({ s: search.trim() });
  const data = await fetchMealDB(`search.php?${params}`);

  return Array.isArray(data.meals) ? data.meals : [];
}

export async function getMealCategories() {
  const data = await fetchMealDB("categories.php");
  return Array.isArray(data.categories) ? data.categories : [];
}

export async function getMealsByCategory(category) {
  const params = new URLSearchParams({ c: category });
  const data = await fetchMealDB(`filter.php?${params}`);

  return Array.isArray(data.meals) ? data.meals : [];
}

export async function getMealDetail(id) {
  const params = new URLSearchParams({ i: id });
  const data = await fetchMealDB(`lookup.php?${params}`);

  return Array.isArray(data.meals) ? data.meals[0] || null : null;
}
