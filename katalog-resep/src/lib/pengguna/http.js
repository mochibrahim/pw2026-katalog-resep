// Bantuan kecil untuk route handler fitur pengguna.
export const galat = (pesan, status) =>
  Response.json({ error: pesan }, { status });

export const belumLogin = () => galat("Silakan login terlebih dahulu.", 401);

export async function bacaJson(request) {
  const body = await request.json().catch(() => null);
  return body && typeof body === "object" ? body : {};
}

export const idResepValid = (id) => typeof id === "string" && /^\d{1,10}$/.test(id);
