import { getCurrentUser } from "../../../../lib/pengguna/sesi.js";
import { deleteUlasan, findUlasan, updateUlasan } from "../../../../lib/pengguna/data.js";
import { bacaJson, belumLogin, galat } from "../../../../lib/pengguna/http.js";
import { validasiUlasan } from "../../../../lib/validations/ulasan.js";

// Memastikan ulasan ada dan milik pengguna yang sedang login.
async function cekPemilik(params) {
  const user = await getCurrentUser();
  if (!user) return { gagal: belumLogin() };

  const { id } = await params;
  const ulasan = await findUlasan(id);
  if (!ulasan) return { gagal: galat("Ulasan tidak ditemukan.", 404) };

  if (ulasan.userId !== user.id) {
    return { gagal: galat("Ini bukan ulasan milikmu.", 403) };
  }

  return { id };
}

export async function PATCH(request, { params }) {
  const { id, gagal } = await cekPemilik(params);
  if (gagal) return gagal;

  const { data, error } = validasiUlasan(await bacaJson(request));
  if (error) return galat(error, 400);

  return Response.json({ data: await updateUlasan(id, data) });
}

export async function DELETE(request, { params }) {
  const { id, gagal } = await cekPemilik(params);
  if (gagal) return gagal;

  await deleteUlasan(id);
  return new Response(null, { status: 204 });
}

