import { getCurrentUser } from "../../../../lib/pengguna/sesi.js";
import { removeFavorit } from "../../../../lib/pengguna/data.js";
import { belumLogin, galat } from "../../../../lib/pengguna/http.js";

// [id] adalah ID resep.
export async function DELETE(request, { params }) {
  const user = await getCurrentUser();
  if (!user) return belumLogin();

  const { id } = await params;
  const terhapus = await removeFavorit(user.id, id);
  if (!terhapus) return galat("Favorit tidak ditemukan.", 404);

  return new Response(null, { status: 204 });
}
