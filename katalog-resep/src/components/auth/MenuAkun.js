"use client";

import Link from "next/link";
import { authClient } from "../../lib/auth-client.js";

export default function MenuAkun() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;
  if (!session) return <Link href="/login">Login</Link>;

  async function keluar() {
    await authClient.signOut();
    window.location.assign("/login");
  }

  return (
    <>
      {session.user.role === "admin" && <Link href="/dashboard">Dashboard</Link>}
      <button onClick={keluar} className="cursor-pointer">Logout</button>
    </>
  );
}
