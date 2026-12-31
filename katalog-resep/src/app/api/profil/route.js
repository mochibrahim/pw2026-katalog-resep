import { getCurrentUser } from "../../../lib/pengguna/sesi.js";
import { updateProfil } from "../../../lib/pengguna/data.js";
import { bacaJson, belumLogin, galat } from "../../../lib/pengguna/http.js";
import { validasiProfil } from "../../../lib/validations/profil.js";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  return Response.json({ data: user });
}

export async function PATCH(request) {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  const { data, error } = validasiProfil(await bacaJson(request));
  if (error) return galat(error, 400);

  return Response.json({ data: await updateProfil(user.id, data) });
}
