import { Suspense } from "react";
import { requireAdmin } from "../../lib/pengguna/sesi.js";

// Semua halaman /dashboard hanya untuk admin.
// Server action / API admin tetap wajib memanggil requireAdmin() atau cek role.
async function HanyaAdmin({ children }) {
  await requireAdmin();
  return children;
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-6">Memeriksa akses...</p>}>
      <HanyaAdmin>{children}</HanyaAdmin>
    </Suspense>
  );
}
