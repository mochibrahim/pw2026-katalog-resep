# Database dan Autentikasi

## ERD

```mermaid
erDiagram
  USER ||--o{ SESSION : punya
  USER ||--o{ ACCOUNT : punya
  USER ||--o{ FAVORITE : menyimpan
  USER ||--o{ REVIEW : menulis
  USER |o--o{ RECIPE : membuat
  CATEGORY ||--o{ RECIPE : mengelompokkan
  RECIPE ||--o{ RECIPE_INGREDIENT : memakai
  INGREDIENT ||--o{ RECIPE_INGREDIENT : dipakai
```

- Model utama: Category, Recipe, Ingredient, RecipeIngredient, Favorite, Review.
- Many-to-many: Recipe - Ingredient (lewat RecipeIngredient).
- `resepId` pada Favorite dan Review adalah ID dari TheMealDB, bukan `Recipe.id`.
- `verification` dipakai internal oleh Better Auth.

## Menjalankan

1. Salin `.env.example` menjadi `.env`, lalu isi.
2. `npm install`
3. `npx prisma db init` (membuat tabel, cukup sekali per database)
4. `npm run db:seed` (2 akun dan 11 resep contoh)
5. `npm run dev`

## Akun demo

- Admin: `admin@example.com` (password: `SEED_ADMIN_PASSWORD`)
- User: `user@example.com` (password: `SEED_USER_PASSWORD`)

## Hak akses

- `/dashboard/*` hanya untuk admin (`src/proxy.js`).
- API atau server action admin di luar `/dashboard` wajib mengecek `role === "admin"` dari `getCurrentUser()`.
