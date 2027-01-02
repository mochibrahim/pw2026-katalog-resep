// Jalankan: npm run db:seed   (aman dijalankan berulang kali)
import "dotenv/config";
import { db } from "../src/prisma/db.ts";
import { auth } from "../src/lib/auth.js";

const { User, Category, Recipe, Ingredient, RecipeIngredient } = db.orm.public;

// ---------- Akun demo ----------
const akun = [
  { name: "Admin", email: "admin@example.com", role: "admin", password: process.env.SEED_ADMIN_PASSWORD },
  { name: "Pengguna Demo", email: "user@example.com", role: "user", password: process.env.SEED_USER_PASSWORD },
];

for (const { name, email, role, password } of akun) {
  if (!password) throw new Error("Isi SEED_ADMIN_PASSWORD dan SEED_USER_PASSWORD di .env");
  if (!(await User.where({ email }).first())) {
    await auth.api.signUpEmail({ body: { name, email, password } });
  }
  await User.where({ email }).updateFirst({ role });
}
const admin = await User.where({ email: "admin@example.com" }).first();

// ---------- Resep contoh: [judul, kategori, bahan, cara] ----------
const resep = [
  ["Nasi Goreng", "Makanan Utama", { Nasi: "2 piring", Telur: "1 butir", "Kecap manis": "2 sdm", "Bawang merah": "4 siung" }, "Tumis bawang, masak telur, masukkan nasi dan kecap, aduk rata."],
  ["Ayam Goreng", "Makanan Utama", { Ayam: "500 g", "Bawang putih": "4 siung", Garam: "1 sdt" }, "Lumuri ayam dengan bumbu, diamkan 30 menit, goreng sampai matang."],
  ["Soto Ayam", "Sup", { Ayam: "500 g", Kunyit: "2 cm", "Bawang putih": "4 siung" }, "Rebus ayam, tumis bumbu, masukkan ke kaldu, masak sampai meresap."],
  ["Sayur Asem", "Sup", { "Asam jawa": "1 sdm", Jagung: "1 buah", "Kacang panjang": "5 batang" }, "Rebus air, masukkan jagung, sayuran, dan asam jawa sampai matang."],
  ["Gado-Gado", "Salad", { "Kacang tanah": "150 g", Tahu: "2 buah", "Kacang panjang": "5 batang" }, "Rebus sayuran, haluskan bumbu kacang, lalu siram di atasnya."],
  ["Tempe Orek", "Lauk", { Tempe: "1 papan", "Kecap manis": "2 sdm", "Bawang merah": "4 siung" }, "Goreng tempe, tumis bumbu, campur dengan kecap."],
  ["Telur Balado", "Lauk", { Telur: "4 butir", Cabai: "8 buah", "Bawang merah": "5 siung" }, "Rebus dan goreng telur, tumis sambal, aduk bersama telur."],
  ["Pisang Goreng", "Camilan", { Pisang: "6 buah", "Tepung terigu": "150 g", Gula: "1 sdm" }, "Celupkan pisang ke adonan, goreng sampai keemasan."],
  ["Klepon", "Camilan", { "Tepung ketan": "200 g", "Gula merah": "100 g", "Kelapa parut": "100 g" }, "Isi adonan dengan gula merah, rebus sampai mengapung, gulingkan di kelapa."],
  ["Es Cendol", "Minuman", { Cendol: "200 g", Santan: "200 ml", "Gula merah": "100 g" }, "Tata cendol dalam gelas, tuang gula cair, santan, dan es."],
  ["Wedang Jahe", "Minuman", { Jahe: "5 cm", "Gula merah": "50 g" }, "Rebus jahe yang dimemarkan bersama gula sampai harum."],
];

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const cari = async (Model, where, data) => (await Model.where(where).first()) ?? Model.create(data);

for (const [title, kategori, bahan, instructions] of resep) {
  const category = await cari(Category, { name: kategori }, { name: kategori, slug: slugify(kategori) });
  const slug = slugify(title);
  const recipe = await cari(Recipe, { slug }, { title, slug, instructions, categoryId: category.id, authorId: admin.id });

  for (const [name, quantity] of Object.entries(bahan)) {
    const ingredient = await cari(Ingredient, { name }, { name });
    const kunci = { recipeId: recipe.id, ingredientId: ingredient.id };
    await cari(RecipeIngredient, kunci, { ...kunci, quantity });
  }
}

console.log(`Seed selesai: ${akun.length} akun, ${resep.length} resep.`);
process.exit(0);
