
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-7xl font-bold">404</h1>
      <h2 className="text-2xl font-semibold">Halaman Tidak Ditemukan</h2>
      <p className="text-gray-600">
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-black px-5 py-2 text-white"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
