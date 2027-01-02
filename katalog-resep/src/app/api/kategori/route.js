
import { db } from "../../../lib/prisma.js";

const { Category } = db.orm.public;

// GET: mengambil daftar kategori dari database
export async function GET() {
  try {
    const kategori = await Category.where({})
      .all();

    return Response.json({
      data: kategori,
    });
  } catch (error) {
    console.error("Gagal mengambil kategori:", error);

    return Response.json(
      { error: "Gagal mengambil data kategori." },
      { status: 500 }
    );
  }
}
