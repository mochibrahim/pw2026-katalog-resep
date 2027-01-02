// Semua perubahan data selalu dibatasi oleh userId pemiliknya.
import { db } from "../prisma.js";

const { User, Favorite, Review } = db.orm.public;

export async function updateProfil(userId, { name, username }) {
  const user = await User.where({ id: userId }).updateFirst({
    name,
    username,
    updatedAt: new Date(),
  });
  return { id: user.id, email: user.email, name: user.name, username: user.username };
}

export async function listFavorit(userId) {
  return Favorite.where({ userId }).orderBy((f) => f.createdAt.desc()).all();
}

export async function addFavorit(userId, { resepId, nama, gambar }) {
  const ada = await Favorite.where({ userId, resepId }).first();
  return ada ?? Favorite.create({ userId, resepId, nama, gambar });
}

export async function removeFavorit(userId, resepId) {
  return Boolean(await Favorite.where({ userId, resepId }).deleteFirst());
}

export async function listUlasan(resepId) {
  const hasil = await Review.where({ resepId })
    .include("user")
    .orderBy((r) => r.createdAt.desc())
    .all();

  return [...hasil].map(({ user, ...ulasan }) => ({ ...ulasan, nama: user.name }));
}

export async function findUlasan(id) {
  return Review.where({ id }).first();
}

// Satu pengguna hanya boleh punya satu ulasan per resep.
export async function createUlasan(userId, { resepId, rating, komentar }) {
  if (await Review.where({ userId, resepId }).first()) return null;

  return Review.create({
    id: crypto.randomUUID(),
    userId,
    resepId,
    rating,
    komentar,
  });
}

export async function updateUlasan(id, { rating, komentar }) {
  return Review.where({ id }).updateFirst({ rating, komentar });
}

export async function deleteUlasan(id) {
  await Review.where({ id }).deleteFirst();
}
