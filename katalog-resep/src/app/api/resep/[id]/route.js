
import { db } from "../../../../lib/prisma.js";
import { requireAdmin } from "../../../../lib/pengguna/sesi.js";

const { Recipe, Category } = db.orm.public;

function validId(id) {
  const number = Number(id);
  return Number.isSafeInteger(number) && number > 0 ? number : null;
}

// GET: mengambil detail resep berdasarkan ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const recipeId = validId(id);

    if (!recipeId) {
      return Response.json(
        { error: "ID resep tidak valid." },
        { status: 400 }
      );
    }

    const resep = await Recipe.where({ id: recipeId })
      .include("category")
      .include("ingredients")
      .first();

    if (!resep) {
      return Response.json(
        { error: "Resep tidak ditemukan." },
        { status: 404 }
      );
    }

    return Response.json({ data: resep });
  } catch (error) {
    console.error("Gagal mengambil detail resep:", error);
    return Response.json(
      { error: "Gagal mengambil detail resep." },
      { status: 500 }
    );
  }
}

// PATCH: memperbarui resep
export async function PATCH(request, { params }) {
  try {
    await requireAdmin();

    const { id } = await params;
    const recipeId = validId(id);

    if (!recipeId) {
      return Response.json(
        { error: "ID resep tidak valid." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { title, description, instructions, imageUrl, categoryId } = body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof instructions !== "string" ||
      !instructions.trim() ||
      !Number.isSafeInteger(Number(categoryId)) ||
      Number(categoryId) <= 0
    ) {
      return Response.json(
        { error: "Judul, instruksi, dan kategori wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    const resepLama = await Recipe.where({ id: recipeId }).first();

    if (!resepLama) {
      return Response.json(
        { error: "Resep tidak ditemukan." },
        { status: 404 }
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

    if (slugAda && slugAda.id !== recipeId) {
      return Response.json(
        { error: "Judul resep sudah digunakan." },
        { status: 409 }
      );
    }

    const hasil = await Recipe.where({ id: recipeId }).updateFirst({
      title: title.trim(),
      slug,
      description:
        typeof description === "string" ? description.trim() || null : null,
      instructions: instructions.trim(),
      imageUrl: typeof imageUrl === "string" ? imageUrl.trim() || null : null,
      categoryId: Number(categoryId),
    });

    return Response.json({
      message: "Resep berhasil diperbarui.",
      data: hasil,
    });
  } catch (error) {
    console.error("Gagal memperbarui resep:", error);
    return Response.json(
      { error: "Gagal memperbarui resep." },
      { status: 500 }
    );
  }
}

// DELETE: menghapus resep
export async function DELETE(request, { params }) {
  try {
    await requireAdmin();

    const { id } = await params;
    const recipeId = validId(id);

    if (!recipeId) {
      return Response.json(
        { error: "ID resep tidak valid." },
        { status: 400 }
      );
    }

    const resep = await Recipe.where({ id: recipeId }).first();

    if (!resep) {
      return Response.json(
        { error: "Resep tidak ditemukan." },
        { status: 404 }
      );
    }

    await Recipe.where({ id: recipeId }).deleteFirst();

    return Response.json({
      message: "Resep berhasil dihapus.",
    });
  } catch (error) {
    console.error("Gagal menghapus resep:", error);
    return Response.json(
      { error: "Gagal menghapus resep." },
      { status: 500 }
    );
  }
}
