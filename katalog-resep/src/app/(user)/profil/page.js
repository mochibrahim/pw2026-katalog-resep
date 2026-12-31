import Link from "next/link";
import { Suspense } from "react";
import FormProfil from "../../../components/profil/FormProfil.js";
import { getCurrentUser } from "../../../lib/pengguna/sesi.js";

export const metadata = { title: "Profil Saya" };

async function IsiProfil() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <p className="mt-4 text-gray-600">
        <Link href="/login" className="font-semibold text-orange-600">Login</Link>{" "}
        untuk melihat profilmu.
      </p>
    );
  }

  return (
    <>
      <p className="mt-4 text-gray-600">Email: {user.email}</p>
      <FormProfil key={user.id} name={user.name} username={user.username} />
    </>
  );
}

export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-gray-900">Profil Saya</h1>
        <Suspense fallback={<p className="mt-4 text-gray-600">Memuat...</p>}>
          <IsiProfil />
        </Suspense>
      </div>
    </main>
  );
}
