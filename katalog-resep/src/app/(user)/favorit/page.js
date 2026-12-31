import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser } from "../../../lib/pengguna/sesi.js";
import { listFavorit } from "../../../lib/pengguna/data.js";

export const metadata = { title: "Resep Favorit" };

async function DaftarFavorit() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <p className="mt-4 text-gray-600">
        <Link href="/login" className="font-semibold text-orange-600">Login</Link>{" "}
        untuk melihat resep favoritmu.
      </p>
    );
  }

  const favorit = await listFavorit(user.id);

  if (favorit.length === 0) {
    return (
      <p className="mt-4 text-gray-600">
        Belum ada favorit.{" "}
        <Link href="/resep" className="font-semibold text-orange-600">Cari resep</Link>
      </p>
    );
  }

  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {favorit.map((f) => (
        <li key={f.resepId} className="overflow-hidden rounded-xl bg-white shadow-sm">
          <Link href={`/resep/${f.resepId}`}>
            <img src={f.gambar} alt={f.nama} className="h-48 w-full object-cover" />
            <p className="p-4 font-semibold text-gray-900">{f.nama}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function FavoritPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900">Resep Favorit</h1>
        <Suspense fallback={<p className="mt-4 text-gray-600">Memuat...</p>}>
          <DaftarFavorit />
        </Suspense>
      </div>
    </main>
  );
}
