// SEMENTARA: ganti isi getCurrentUser() dengan sesi Better Auth (Anggota 1).
// Fungsi ini hanya aktif saat "npm run dev"; di production selalu null.
import { cookies } from "next/headers";
import { getProfil } from "./data.js";

export const AKUN_DEMO = ["demo1", "demo2"];
export const COOKIE_DEMO = "dev_user";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  if (process.env.NODE_ENV !== "development") return null;

  const id = cookieStore.get(COOKIE_DEMO)?.value;
  return AKUN_DEMO.includes(id) ? getProfil(id) : null;
}
