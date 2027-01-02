
"use client";

import Link from "next/link";
import { authClient } from "../../lib/auth-client.js";

export default function AdminNavbar() {
  async function keluar() {
    await authClient.signOut();
    window.location.assign("/login");
  }

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5 md:px-10">
      <Link href="/dashboard" className="text-xl font-bold text-gray-900">
        Katalog Resep <span className="text-orange-600">Admin</span>
      </Link>

      <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-gray-700">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/resep">Kelola Resep</Link>
        <Link href="/dashboard/resep/tambah">Tambah Resep</Link>
        <Link href="/resep">Lihat Website</Link>

        <button
          onClick={keluar}
          className="font-semibold text-red-600 hover:text-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
