export function validasiUlasan({ rating, komentar }) {
  const teks = typeof komentar === "string" ? komentar.trim() : "";

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Rating harus berupa angka 1 sampai 5." };
  }

  if (teks.length < 3 || teks.length > 500) {
    return { error: "Komentar harus 3 sampai 500 karakter." };
  }

  return { data: { rating, komentar: teks } };
}
