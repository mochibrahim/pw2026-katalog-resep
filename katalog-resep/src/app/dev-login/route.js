// SEMENTARA: untuk menguji dua akun sebelum login asli jadi. Hapus setelahnya.
// Pakai: /dev-login?akun=demo1 atau demo2. /dev-login?akun=keluar untuk logout.
import { cookies } from "next/headers";
import { AKUN_DEMO, COOKIE_DEMO } from "../../lib/pengguna/sesi.js";

export async function GET(request) {
  const akun = new URL(request.url).searchParams.get("akun");
  const cookieStore = await cookies();

  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 });
  }

  if (AKUN_DEMO.includes(akun)) {
    cookieStore.set(COOKIE_DEMO, akun, { httpOnly: true, sameSite: "lax", path: "/" });
  } else {
    cookieStore.delete(COOKIE_DEMO);
  }

  return new Response(null, { status: 303, headers: { Location: "/profil" } });
}
