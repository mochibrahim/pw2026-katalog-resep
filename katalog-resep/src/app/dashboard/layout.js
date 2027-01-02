
import { Suspense } from "react";
import { requireAdmin } from "../../lib/pengguna/sesi.js";
import AdminNavbar from "../../components/dashboard/AdminNavbar.js";

async function HanyaAdmin({ children }) {
  await requireAdmin();

  return (
    <>
      <AdminNavbar />
      {children}
    </>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-6">Memeriksa akses...</p>}>
      <HanyaAdmin>{children}</HanyaAdmin>
    </Suspense>
  );
}
