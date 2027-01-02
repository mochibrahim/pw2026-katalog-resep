import Link from "next/link";
import DashboardHeader from "../../components/dashboard/DashboardHeader.js";
import StatCard from "../../components/dashboard/StatCard.js";

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-8">
      {/* Judul Dashboard */}
      <DashboardHeader
        title="Dashboard Admin"
        description="Selamat datang di halaman pengelolaan Katalog Resep."
      />

      {/* Ringkasan Statistik */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Resep"
          value="--"
          description="Menunggu koneksi database"
        />

        <StatCard
          title="Resep Terbaru"
          value="--"
          description="Menunggu koneksi database"
        />

        <StatCard
          title="Data Resep"
          value="Belum terhubung"
          description="Statistik akan ditampilkan setelah integrasi database"
        />
      </div>

      {/* Menu Pengelolaan Resep */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Pengelolaan Resep
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Kelola data resep yang tersedia di aplikasi Katalog Resep.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/dashboard/resep"
            className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
          >
            Lihat Daftar Resep
          </Link>

          <Link
            href="/dashboard/resep/tambah"
            className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Tambah Resep
          </Link>
        </div>
      </div>
    </div>
  );
}