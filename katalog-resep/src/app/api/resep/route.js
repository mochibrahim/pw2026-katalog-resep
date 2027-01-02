
import { db } from "../../../lib/prisma.js";
import { requireAdmin } from "../../../lib/pengguna/sesi.js";

const { Recipe, Category, RecipeIngredient, Ingredient } = db.orm.public;

export async function GET() {
  try {
    const resep = await Recipe.where({})
      .include("category")
      .include("ingredients")
      .all();

    return Response.json({ data: resep });
  } catch (error) {
    console.error("Gagal mengambil resep:", error);
    return Response.json(
      { error: "Gagal mengambil data resep." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await requireAdmin();
    const body = await request.json();

    const {
      title,
      description,
      instructions,
      imageUrl,
      categoryId,
      ingredients = [],
    } = body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof instructions !== "string" ||
      !instructions.trim() ||
      !Number.isSafeInteger(Number(categoryId)) ||
      Number(categoryId) <= 0
    ) {
      return Response.json(
        { error: "Judul, instruksi, dan kategori wajib diisi." },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(ingredients) ||
      ingredients.some(
        (item) =>
          typeof item.name !== "string" ||
          !item.name.trim() ||
          typeof item.quantity !== "string" ||
          !item.quantity.trim()
      )
    ) {
      return Response.json(
        { error: "Nama bahan dan takaran harus diisi dengan benar." },
        { status: 400 }
      );
    }

    const kategori = await Category.where({
      id: Number(categoryId),
    }).first();

    if (!kategori) {
      return Response.json(
        { error: "Kategori tidak ditemukan." },
        { status: 404 }
      );
    }

    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const slugAda = await Recipe.where({ slug }).first();

    if (slugAda) {
      return Response.json(
        { error: "Judul resep sudah digunakan." },
        { status: 409 }
      );
    }

    const resep = await Recipe.create({
      title: title.trim(),
      slug,
      description: description?.trim() || null,
      instructions: instructions.trim(),
      imageUrl: imageUrl?.trim() || null,
      categoryId: Number(categoryId),
      authorId: user.id,
    });

    for (const item of ingredients) {
      const namaBahan = item.name.trim();
      let bahan = await Ingredient.where({
        name: namaBahan,
      }).first();

      if (!bahan) {
        bahan = await Ingredient.create({
          name: namaBahan,
        });
      }

      await RecipeIngredient.create({
        recipeId: resep.id,
        ingredientId: bahan.id,
        quantity: item.quantity.trim(),
      });
    }

    return Response.json(
      {
        message: "Resep dan bahan berhasil ditambahkan.",
        data: resep,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Gagal menambahkan resep:", error);
    return Response.json(
      { error: "Gagal menambahkan resep dan bahan.",
        detail: error.message },
      { status: 500 }
    );
  }
}
