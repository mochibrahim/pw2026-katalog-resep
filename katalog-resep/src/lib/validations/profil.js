// Hanya name dan username yang boleh diubah.
export function validasiProfil({ name, username }) {
  const nama = typeof name === "string" ? name.trim() : "";
  const user = typeof username === "string" ? username.trim() : "";

  if (nama.length < 2 || nama.length > 60) {
    return { error: "Nama harus 2 sampai 60 karakter." };
  }

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(user)) {
    return { error: "Username harus 3-20 karakter: huruf, angka, atau _." };
  }

  return { data: { name: nama, username: user } };
}
