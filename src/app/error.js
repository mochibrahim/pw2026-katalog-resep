
"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h2 className="text-2xl font-bold">Terjadi Kesalahan</h2>
      <p className="text-gray-600">
        Maaf, halaman mengalami masalah.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-lg bg-black px-5 py-2 text-white"
      >
        Coba Lagi
      </button>
    </div>
  );
}
