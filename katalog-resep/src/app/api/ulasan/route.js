import { getCurrentUser } from "../../../lib/pengguna/sesi.js";
import { createUlasan, listUlasan } from "../../../lib/pengguna/data.js";
import { bacaJson, belumLogin, galat, idResepValid } from "../../../lib/pengguna/http.js";
import { validasiUlasan } from "../../../lib/validations/ulasan.js";
import { getMealDetail } from "../../../lib/themealdb/index.js";

// Daftar ulasan boleh dilihat tanpa login.
export async function GET(request) {
  const resepId = new URL(request.url).searchParams.get("resep");
  if (!idResepValid(resepId)) return galat("ID resep tidak valid.", 400);

  const user = await getCurrentUser();
  const data = (await listUlasan(resepId)).map(({ userId, ...ulasan }) => ({
    ...ulasan,
    milikSaya: userId === user?.id,
  }));

  return Response.json({ data, login: Boolean(user) });
}

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  const body = await bacaJson(request);
  if (!idResepValid(body.resepId)) return galat("ID resep tidak valid.", 400);

  const { data, error } = validasiUlasan(body);
  if (error) return galat(error, 400);

  if (!(await getMealDetail(body.resepId))) {
    return galat("Resep tidak ditemukan.", 404);
  }

  const ulasan = await createUlasan(user.id, { resepId: body.resepId, ...data });
  if (!ulasan) return galat("Kamu sudah mengulas resep ini.", 409);

  return Response.json({ data: ulasan }, { status: 201 });
}
