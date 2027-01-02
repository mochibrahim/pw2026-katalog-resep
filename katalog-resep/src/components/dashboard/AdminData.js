
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const RECIPE_KEY = "katalog_admin_recipes_v1";
const CATEGORY_KEY = "katalog_admin_categories_v1";

const DEFAULT_CATEGORIES = [
  "Sarapan",
  "Makan Siang",
  "Makan Malam",
  "Minuman",
  "Camilan",
];

function read(key, fallback) {
  try {
    const value = JSON.parse(
      window.localStorage.getItem(key) || "null"
    );
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function makeId() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `resep-${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

// =====================================================
// DAFTAR RESEP
// =====================================================

export function RecipeManager() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setItems(read(RECIPE_KEY, []));
    setReady(true);
  }, []);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return items.filter((item) =>
      `${item.name || ""} ${item.category || ""}`
        .toLowerCase()
        .includes(keyword)
    );
  }, [items, query]);

  function remove(id) {
    const selected = items.find((item) => item.id === id);

    if (
      !window.confirm(
        `Hapus resep "${selected?.name || "ini"}"? Tindakan ini tidak dapat dibatalkan.`
      )
    ) {
      return;
    }

    const next = items.filter((item) => item.id !== id);

    setItems(next);
    write(RECIPE_KEY, next);
    setNotice("Resep berhasil dihapus.");
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Daftar resep
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {ready
              ? `${items.length} resep tersimpan pada browser ini.`
              : "Memuat data..."}
          </p>
        </div>

        <Link
          href="/dashboard/resep/tambah"
          className="inline-flex justify-center rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-700"
        >
          + Tambah resep
        </Link>
      </div>

      <input
        className={`${inputClass} mb-4`}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari nama atau kategori resep..."
        aria-label="Cari resep"
      />

      {notice && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700"
        >
          {notice}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4">Resep</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Deskripsi</th>
                <th className="px-5 py-4 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filtered.map((item) => (
                <tr key={item.id} className="align-middle">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-lg">
                          🍽
                        </div>
                      )}

                      <span className="font-semibold text-gray-900">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.category}
                  </td>

                  <td className="max-w-xs truncate px-5 py-4 text-gray-500">
                    {item.description || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        className="rounded-lg border border-gray-200 px-3 py-2 font-medium hover:bg-gray-50"
                        href={`/dashboard/resep/${item.id}/edit`}
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="rounded-lg border border-red-200 px-3 py-2 font-medium text-red-600 hover:bg-red-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {ready && filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-14 text-center">
                    <p className="font-semibold text-gray-800">
                      {query
                        ? "Resep tidak ditemukan"
                        : "Belum ada resep"}
                    </p>
                    <p className="mt-1 text-gray-500">
                      {query
                        ? "Coba kata kunci lain."
                        : "Tambahkan resep pertama untuk mengisi daftar ini."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
        Mode demo: data resep disimpan di localStorage browser ini.
      </p>
    </>
  );
}

// =====================================================
// FORM TAMBAH DAN EDIT RESEP
// =====================================================

export function RecipeForm({ recipeId }) {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const [form, setForm] = useState({
    name: "",
    category: DEFAULT_CATEGORIES[0],
    description: "",
    image: "",
    ingredients: "",
    instructions: "",
  });

  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedCategories = read(
      CATEGORY_KEY,
      DEFAULT_CATEGORIES.map((name, index) => ({
        id: `default-${index}`,
        name,
      }))
    );

    const names = storedCategories
      .map((item) => item.name)
      .filter(Boolean);

    const availableCategories = names.length
      ? names
      : DEFAULT_CATEGORIES;

    setCategories(availableCategories);

    if (recipeId) {
      const found = read(RECIPE_KEY, []).find(
        (item) => item.id === recipeId
      );

      if (found) {
        setForm({
          name: found.name || "",
          category: found.category || availableCategories[0],
          description: found.description || "",
          image: found.image || "",
          ingredients: found.ingredients || "",
          instructions: found.instructions || "",
        });
      } else {
        setMessage(
          "Data resep tidak ditemukan. Silakan kembali ke daftar resep."
        );
      }
    }

    setReady(true);
  }, [recipeId]);

  function update(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (message) setMessage("");
  }

  function submit(event) {
    event.preventDefault();
    setMessage("");

    const cleanName = form.name.trim();

    if (!cleanName) {
      return setMessage("Nama resep wajib diisi.");
    }

    if (!form.category) {
      return setMessage("Kategori resep wajib dipilih.");
    }

    if (form.image.trim()) {
      try {
        const url = new URL(form.image.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("URL tidak valid");
        }
      } catch {
        return setMessage(
          "URL gambar harus diawali http:// atau https://."
        );
      }
    }

    const currentItems = read(RECIPE_KEY, []);

    const existing = recipeId
      ? currentItems.find((item) => item.id === recipeId)
      : null;

    if (recipeId && !existing) {
      return setMessage(
        "Resep yang akan diedit tidak ditemukan."
      );
    }

    const nextItem = {
      id: recipeId || makeId(),
      name: cleanName,
      category: form.category,
      description: form.description.trim(),
      image: form.image.trim(),
      ingredients: form.ingredients.trim(),
      instructions: form.instructions.trim(),
      createdAt:
        existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const nextItems = recipeId
      ? currentItems.map((item) =>
          item.id === recipeId ? nextItem : item
        )
      : [nextItem, ...currentItems];

    try {
      write(RECIPE_KEY, nextItems);
      window.location.assign("/dashboard/resep");
    } catch {
      setMessage(
        "Data gagal disimpan di browser. Periksa ruang penyimpanan browser."
      );
    }
  }

  if (!ready) {
    return (
      <p className="text-sm text-gray-500">
        Memuat formulir...
      </p>
    );
  }

  if (
    recipeId &&
    message.startsWith("Data resep tidak ditemukan")
  ) {
    return (
      <div className="max-w-3xl rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
        {message}

        <div className="mt-4">
          <Link
            href="/dashboard/resep"
            className="font-semibold underline"
          >
            Kembali ke daftar resep
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="grid gap-5">
        <Field label="Nama resep *">
          <input
            required
            maxLength={100}
            className={inputClass}
            value={form.name}
            onChange={(event) =>
              update("name", event.target.value)
            }
            placeholder="Contoh: Nasi Goreng Spesial"
          />
        </Field>

        <Field label="Kategori *">
          <select
            required
            className={inputClass}
            value={form.category}
            onChange={(event) =>
              update("category", event.target.value)
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Deskripsi">
          <textarea
            rows={3}
            maxLength={500}
            className={inputClass}
            value={form.description}
            onChange={(event) =>
              update("description", event.target.value)
            }
            placeholder="Deskripsi singkat resep..."
          />
        </Field>

        <Field label="URL gambar">
          <input
            type="url"
            className={inputClass}
            value={form.image}
            onChange={(event) =>
              update("image", event.target.value)
            }
            placeholder="https://contoh.com/gambar.jpg"
          />
        </Field>

        <Field label="Bahan-bahan">
          <textarea
            rows={6}
            className={inputClass}
            value={form.ingredients}
            onChange={(event) =>
              update("ingredients", event.target.value)
            }
            placeholder={
              "Tulis satu bahan per baris.\n\nContoh:\n2 piring nasi\n2 siung bawang putih\n2 butir telur\nGaram secukupnya"
            }
          />
        </Field>

        <Field label="Langkah memasak">
          <textarea
            rows={7}
            className={inputClass}
            value={form.instructions}
            onChange={(event) =>
              update("instructions", event.target.value)
            }
            placeholder={
              "Tulis langkah memasak secara berurutan.\n\nContoh:\n1. Panaskan minyak.\n2. Tumis bawang putih.\n3. Masukkan telur.\n4. Masukkan nasi dan bumbu.\n5. Aduk hingga matang."
            }
          />
        </Field>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        Tanda * wajib diisi. Bahan dan langkah memasak ditulis satu per baris.
      </p>

      {message && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {message}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
        >
          {recipeId ? "Simpan perubahan" : "Simpan resep"}
        </button>

        <Link
          href="/dashboard/resep"
          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}

// =====================================================
// PENGELOLAAN KATEGORI
// =====================================================

export function CategoryManager() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setItems(
      read(
        CATEGORY_KEY,
        DEFAULT_CATEGORIES.map((name, index) => ({
          id: `default-${index}`,
          name,
        }))
      )
    );

    setReady(true);
  }, []);

  function save(event) {
    event.preventDefault();

    const clean = name.trim();

    if (!clean) {
      return setMessage("Nama kategori wajib diisi.");
    }

    if (
      items.some(
        (item) =>
          item.name.toLowerCase() === clean.toLowerCase() &&
          item.id !== editing
      )
    ) {
      return setMessage("Kategori tersebut sudah ada.");
    }

    const next = editing
      ? items.map((item) =>
          item.id === editing
            ? { ...item, name: clean }
            : item
        )
      : [{ id: makeId(), name: clean }, ...items];

    setItems(next);
    write(CATEGORY_KEY, next);

    setName("");
    setEditing(null);
    setMessage("Kategori berhasil disimpan.");
  }

  function remove(id) {
    if (
      !window.confirm(
        "Hapus kategori ini? Resep yang memakai kategori ini perlu diperiksa kembali."
      )
    ) {
      return;
    }

    const next = items.filter((item) => item.id !== id);

    setItems(next);
    write(CATEGORY_KEY, next);
  }

  if (!ready) {
    return <p className="text-sm text-gray-500">Memuat kategori...</p>;
  }

  return (
    <>
      <form
        onSubmit={save}
        className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-end"
      >
        <label className="flex-1">
          <span className="mb-1.5 block text-sm font-semibold text-gray-700">
            {editing ? "Ubah nama kategori" : "Nama kategori baru"}
          </span>

          <input
            className={inputClass}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setMessage("");
            }}
            placeholder="Contoh: Makanan Tradisional"
            maxLength={60}
          />
        </label>

        <button className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700">
          {editing ? "Simpan" : "Tambah kategori"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setName("");
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold"
          >
            Batal edit
          </button>
        )}
      </form>

      {message && (
        <p className="mb-4 text-sm text-gray-600">{message}</p>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-5 py-4">Nama kategori</th>
              <th className="px-5 py-4 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-4 font-medium text-gray-800">
                  {item.name}
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(item.id);
                        setName(item.name);
                        setMessage("");
                      }}
                      className="rounded-lg border border-gray-200 px-3 py-2 hover:bg-gray-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {items.length === 0 && (
              <tr>
                <td
                  colSpan={2}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  Belum ada kategori.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
