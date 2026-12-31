import { getCurrentUser } from "../../../lib/pengguna/sesi.js";
import { addFavorit, listFavorit } from "../../../lib/pengguna/data.js";
import { bacaJson, belumLogin, galat, idResepValid } from "../../../lib/pengguna/http.js";
import { getMealDetail } from "../../../lib/themealdb/index.js";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  return Response.json({ data: await listFavorit(user.id) });
}

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  const { resepId } = await bacaJson(request);
  if (!idResepValid(resepId)) return galat("ID resep tidak valid.", 400);

  // Nama dan gambar diambil dari server, bukan dari kiriman pengguna.
  const meal = await getMealDetail(resepId);
  if (!meal) return galat("Resep tidak ditemukan.", 404);

  const favorit = await addFavorit(user.id, {
    resepId,
    nama: meal.strMeal,
    gambar: meal.strMealThumb,
  });
  return Response.json({ data: favorit }, { status: 201 });
}
