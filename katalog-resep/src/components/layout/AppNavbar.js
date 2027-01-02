
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MenuAkun from "../auth/MenuAkun.js";

export default function AppNavbar() {
  const pathname = usePathname();

  // Navbar user tidak ditampilkan di halaman admin.
  if (pathname === "/" || pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <nav className="flex items-center justify-between border-b bg-white px-6 py-5 md:px-10">
      <Link
        href="/resep"
        className="text-xl font-bold text-orange-600"
      >
        Katalog Resep
      </Link>

      <div className="flex flex-wrap gap-5 text-sm font-medium text-gray-700">
        <Link href="/">Beranda</Link>
        <Link href="/resep">Resep</Link>
        <Link href="/kategori">Kategori</Link>
        <Link href="/tentang">Tentang</Link>
        <Link href="/favorit">Favorit</Link>
        <Link href="/profil">Profil</Link>
        <MenuAkun />
      </div>
    </nav>
  );
}
