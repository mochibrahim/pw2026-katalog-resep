
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <section className="mx-auto max-w-5xl py-24 text-center">
        <p className="mb-5 font-bold text-orange-600">
          TEMUKAN INSPIRASI MASAKANMU
        </p>

        <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
          Masak Lebih Mudah dengan Katalog Resep
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
          Temukan berbagai resep makanan, pelajari cara membuatnya,
          dan temukan inspirasi menu untuk setiap hari.
        </p>

        <Link
          href="/resep"
          className="mt-10 inline-block rounded-xl bg-orange-600 px-9 py-4 text-lg font-semibold text-white transition hover:bg-orange-700"
        >
          Jelajahi Resep
        </Link>
      </section>
    </main>
  );
}
