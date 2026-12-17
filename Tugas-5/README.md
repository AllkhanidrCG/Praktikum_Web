# LabStock — Inventaris Barang Laboratorium

Aplikasi inventaris laboratorium untuk tugas terstruktur Modul 5. Proyek menggunakan Next.js App Router, Prisma ORM, dan PostgreSQL Supabase.

## Fitur

- Create, Read, Update, dan Delete barang melalui Server Actions.
- Pencarian kata kunci pada kode, nama, kategori, dan lokasi menggunakan Prisma `contains`.
- Validasi input server-side untuk kode, nama, jumlah unit, tanggal, dan ID.
- Skema berisi tipe `Int`, `String`, `Boolean`, dan `DateTime`.
- `revalidatePath("/")` memperbarui tampilan setelah data diubah.

## Menjalankan proyek

1. Pasang dependensi: `npm install`.
2. Salin `.env.example` menjadi `.env`, lalu isi kredensial koneksi Supabase sendiri. Jangan commit `.env`.
   - `DATABASE_URL`: Supabase Transaction Pooler, port 6543.
   - `DIRECT_URL`: Direct Connection Supabase, port 5432.
3. Sinkronkan model ke database dan generate Prisma Client:

   ```powershell
   npx prisma db push
   npx prisma generate
   ```

4. Isi data contoh (opsional): `node prisma/seed.js`.
5. Jalankan aplikasi: `npm run dev`, lalu buka <http://localhost:3000>.

## Struktur utama

- `prisma/schema.prisma`: model `LabItem` dan tipe kolom database.
- `src/lib/prisma.ts`: singleton Prisma Client.
- `src/app/actions.ts`: aksi CRUD dan pencarian dengan Prisma.
- `src/app/page.tsx`: halaman daftar inventaris dan formulir.
- `prisma/seed.js`: lima contoh aset laboratorium untuk pengujian.

## Variabel koneksi

Template `.env.example` menggunakan format URI Supabase. Ganti placeholder dengan detail proyek masing-masing dan URL-encode karakter khusus dalam kata sandi bila diperlukan. Jangan pernah mengunggah kredensial ke GitHub.
