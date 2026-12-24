# Aturan Teknis Proyek (AI & Developer Guardrails)

1. Gunakan **React Functional Components** berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS (seperti Tailwind/Bootstrap) atau library ikon eksternal; gunakan CSS murni terstruktur di `src/App.css`.
3. Simpan seluruh komponen anak di dalam direktori `src/components/`.
4. Gunakan nama prop dan kunci objek JSON **persis** seperti tertulis di `PRD.md` bagian 4 (`id`, `name`, `category`, `quantity`, `price`, `condition`, `location`, `purchaseDate`).
5. Seluruh pembaruan state array `items` wajib bersifat *immutable* (gunakan spread operator, `.map()`, dan `.filter()`, dilarang mutasi langsung seperti `.push()` atau `.splice()`).
6. Gunakan kunci `localStorage` persis `"inventaris-pribadi-items"` dan tangani kasus JSON rusak secara aman dengan `try/catch`.
7. Format mata uang menggunakan helper terpusat `formatRupiah()` berbasis `Intl.NumberFormat('id-ID', ...)`.
8. Setiap fitur baru harus dikerjakan di *feature branch* terpisah dari `main`, menggunakan pesan commit konvensional (`feat:`, `fix:`, `style:`, `chore:`, `docs:`).
9. Sebelum melakukan merge atau commit akhir, wajib memastikan `npm run build` sukses tanpa galat.
