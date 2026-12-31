// SEMENTARA: data disimpan di memori dan hilang saat server dimatikan.
// Ganti isi fungsi-fungsi ini dengan query Prisma setelah skema Anggota 1 siap.
// Semua perubahan data selalu dibatasi oleh userId pemiliknya.
const store = (globalThis.__dataPengguna ??= {
  profil: new Map(),
  favorit: [],
  ulasan: [],
});

export async function getProfil(userId) {
  return (
    store.profil.get(userId) ?? {
      id: userId,
      email: `${userId}@contoh.test`,
      name: userId === "demo1" ? "Pengguna Demo 1" : "Pengguna Demo 2",
      username: userId,
    }
  );
}

export async function updateProfil(userId, { name, username }) {
  const profil = { ...(await getProfil(userId)), name, username };
  store.profil.set(userId, profil);
  return profil;
}

export async function listFavorit(userId) {
  return store.favorit.filter((f) => f.userId === userId);
}

export async function addFavorit(userId, { resepId, nama, gambar }) {
  const ada = store.favorit.find(
    (f) => f.userId === userId && f.resepId === resepId
  );
  if (ada) return ada;

  const favorit = { userId, resepId, nama, gambar };
  store.favorit.push(favorit);
  return favorit;
}

export async function removeFavorit(userId, resepId) {
  const index = store.favorit.findIndex(
    (f) => f.userId === userId && f.resepId === resepId
  );
  if (index === -1) return false;
  store.favorit.splice(index, 1);
  return true;
}

export async function listUlasan(resepId) {
  const hasil = store.ulasan.filter((u) => u.resepId === resepId);

  return Promise.all(
    hasil.map(async (u) => ({ ...u, nama: (await getProfil(u.userId)).name }))
  );
}

export async function findUlasan(id) {
  return store.ulasan.find((u) => u.id === id) ?? null;
}

// Satu pengguna hanya boleh punya satu ulasan per resep.
export async function createUlasan(userId, { resepId, rating, komentar }) {
  if (store.ulasan.some((u) => u.userId === userId && u.resepId === resepId)) {
    return null;
  }

  const ulasan = {
    id: crypto.randomUUID(),
    userId,
    resepId,
    rating,
    komentar,
    createdAt: new Date().toISOString(),
  };
  store.ulasan.unshift(ulasan);
  return ulasan;
}

export async function updateUlasan(id, { rating, komentar }) {
  const ulasan = await findUlasan(id);
  if (ulasan) Object.assign(ulasan, { rating, komentar });
  return ulasan;
}

export async function deleteUlasan(id) {
  const index = store.ulasan.findIndex((u) => u.id === id);
  if (index !== -1) store.ulasan.splice(index, 1);
}
