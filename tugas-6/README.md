# Inventaris Pribadi — Proyek Mandiri Akhir (Modul 6)

Aplikasi web manajemen **Inventaris Pribadi** berbasis **React + Vite** yang dikembangkan mengikuti alur **Spec-Driven Vibe Coding** (`PRD.md` dan `RULES.md`), alur kerja Git profesional (*feature branch*, *pull request*, `git pull`, dan resolusi *merge conflict*), serta siap di-deploy ke **Vercel**.

## Identitas Praktikan
- **Nama**: Allkhanidr Cavisya Gedalzi
- **NPM**: 243040001
- **Kelas**: A
- **Mata Kuliah**: IF21W0508 — Praktikum Web (Modul 6)

## Fitur Utama
1. **Tambah & Edit Barang** (`ItemForm.jsx`): Validasi nama (maks. 60 karakter), kategori, kondisi, jumlah unit, harga satuan, lokasi penyimpanan, dan tanggal beli dengan kalkulasi subtotal otomatis.
2. **Daftar Inventaris Interaktif** (`ItemList.jsx`): Tampilan kartu barang responsif, badge kondisi yang dapat diklik untuk rotasi status cepat (*Baik* → *Perlu Servis* → *Rusak*), aksi Edit dan Hapus dengan konfirmasi.
3. **Ringkasan Statistik** (`SummaryStats.jsx`): 4 kartu KPI otomatis — Total Jenis Barang, Total Unit, Total Nilai Aset (Rupiah), dan Barang Perlu Perhatian.
4. **Pencarian, Filter & Pengurutan** (`SearchFilterBar.jsx`): Pencarian real-time (nama, kategori, lokasi), filter kategori & kondisi, pengurutan (terbaru, nama A-Z, nilai tertinggi, jumlah terbanyak), dan tombol Reset Filter.
5. **Manajemen Data & Cadangan** (`DataActions.jsx`): Ekspor CSV, Ekspor JSON, Impor JSON tervalidasi, Muat Ulang Data Contoh, dan Kosongkan Daftar.
6. **Persistensi Lokal**: Sinkronisasi otomatis ke `localStorage` dengan kunci `"inventaris-pribadi-items"`.

## Struktur Proyek
```text
inventaris-pribadi/
├── PRD.md
├── RULES.md
├── README.md
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── data/
    │   └── sampleItems.js
    ├── utils/
    │   └── format.js
    └── components/
        ├── ItemForm.jsx
        ├── ItemList.jsx
        ├── SummaryStats.jsx
        ├── SearchFilterBar.jsx
        └── DataActions.jsx
```

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Build Produksi
```bash
npm run build
npm run preview
```

## Alur Branching & Merge Conflict
- `main`: Fondasi awal (`PRD.md`, `RULES.md`, `ItemForm.jsx`, konfigurasi Vite) + hasil merge bertahap.
- `fitur/daftar-filter-barang` (PR 1): Menambahkan komponen `ItemList.jsx`.
- `fitur/pencarian-ringkasan-statistik` (PR 2): Menambahkan `SummaryStats.jsx` dan `SearchFilterBar.jsx`.
- `fitur/kelola-data-ekspor` (PR 3): Menambahkan `DataActions.jsx` serta fitur edit & manajemen data penuh.
- Simulasi *merge conflict* dilakukan pada baris judul `<h1>` di `src/App.jsx`, lalu diselesaikan dan di-merge secara bersih.
