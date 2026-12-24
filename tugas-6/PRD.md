# Product Requirements Document (PRD) — Inventaris Pribadi

## 1. Tujuan Produk
Membangun aplikasi web **Inventaris Pribadi** berbasis React + Vite untuk mencatat, mengelola, mencari, memfilter, dan mengevaluasi daftar barang milik pribadi secara terstruktur langsung di peramban (browser) dengan penyimpanan otomatis di `localStorage`.

Aplikasi ini dikembangkan menggunakan pendekatan **Spec-Driven Vibe Coding** (kontrak spesifikasi tunggal pada `PRD.md` dan `RULES.md`), alur kerja Git profesional (*feature branch*, *pull request*, `git pull`, dan resolusi *merge conflict*), serta siap di-deploy secara otomatis ke Vercel.

## 2. Pengguna Target & Masalah yang Diselesaikan
- **Pengguna Target**: Mahasiswa atau pengguna pribadi yang ingin melacak aset barang (elektronik, buku, perabot, perlengkapan kuliah, aksesori, dan lainnya).
- **Masalah**: Catatan manual sering hilang, sulit mengetahui total nilai aset pribadi, dan sulit membedakan barang yang kondisinya masih baik vs perlu diservis.
- **Solusi**: Antarmuka satu halaman yang bersih, responsif, dan cepat dengan ringkasan nilai aset otomatis serta penyimpanan lokal persisten.

## 3. Pembagian Modul Fitur (Iteratif)

### Iterasi 0 — Fondasi Proyek & Formulir Tambah Barang (`src/components/ItemForm.jsx`)
- Input **Nama Barang** (`name`), wajib diisi, maksimal 60 karakter, menampilkan peringatan jika melebihi batas.
- Dropdown **Kategori** (`category`): `"Elektronik"`, `"Buku"`, `"Perabot"`, `"Aksesori"`, `"Lainnya"`.
- Input **Jumlah** (`quantity`), bilangan bulat minimal `1`.
- Input **Harga Satuan (Rp)** (`price`), angka non-negatif (`>= 0`).
- Dropdown **Kondisi** (`condition`): `"Baik"`, `"Perlu Servis"`, `"Rusak"`.
- Input **Lokasi Penyimpanan** (`location`), opsional, maksimal 40 karakter (default `"Tidak ditentukan"` jika kosong saat disimpan atau string kosong yang ditampilkan rapi).
- Input **Tanggal Beli** (`purchaseDate`), tipe `date` (default hari ini jika tidak diubah).
- Tombol submit nonaktif (`disabled`) jika `name` kosong, `name` > 60 karakter, `quantity` < 1, atau `price` < 0.
- Mendukung mode **Edit** (saat prop `editingItem` diberikan) dan tombol **Batal Edit**.
- Saat dikirim, memanggil prop `onSubmitItem(itemPayload)` lalu mereset formulir.

### Iterasi 1 — Daftar Inventaris & Filter (`fitur/daftar-filter-barang` → `src/components/ItemList.jsx`)
- Menerima props: `items`, `allCount`, `onEditItem`, `onDeleteItem`, `onCycleCondition`.
- Menampilkan kartu/baris daftar barang lengkap dengan:
  - Nama barang & lokasi penyimpanan + tanggal beli terformat Indonesia.
  - Badge **Kategori** (`badge badge-kategori`).
  - Badge **Kondisi** berwarna (`Baik` hijau, `Perlu Servis` kuning, `Rusak` merah) yang bisa diklik untuk mengganti status kondisi secara cepat.
  - Jumlah unit, harga satuan, dan subtotal (`quantity * price`) berformat Rupiah (`Rp`).
  - Tombol **Edit** dan **Hapus** (dengan konfirmasi sederhana sebelum menghapus).
- Menampilkan pesan informatif (`.kosong`) jika hasil filter atau pencarian tidak menemukan barang.

### Iterasi 2 — Ringkasan Statistik, Pencarian & Pengurutan (`fitur/pencarian-ringkasan-statistik`)
- **`src/components/SummaryStats.jsx`**:
  - Menerima prop `items`.
  - Menampilkan 4 kartu KPI terukur:
    1. **Total Jenis Barang** (`items.length`).
    2. **Total Unit** (penjumlahan `item.quantity`).
    3. **Total Nilai Aset** (penjumlahan `item.quantity * item.price` dalam format Rupiah).
    4. **Perlu Perhatian** (jumlah barang dengan kondisi `"Perlu Servis"` atau `"Rusak"`).
- **`src/components/SearchFilterBar.jsx`**:
  - Menerima props: `searchQuery`, `onSearchChange`, `selectedCategory`, `onCategoryChange`, `selectedCondition`, `onConditionChange`, `sortBy`, `onSortChange`, `onResetFilters`.
  - Input pencarian real-time berdasarkan `name`, `category`, atau `location`.
  - Filter tombol/dropdown **Kategori** (`"Semua"` + daftar kategori).
  - Filter tombol **Kondisi** (`"Semua"`, `"Baik"`, `"Perlu Servis"`, `"Rusak"`).
  - Dropdown **Urutkan**: `"Terbaru"`, `"Nama (A-Z)"`, `"Nilai Tertinggi"`, `"Jumlah Terbanyak"`.
  - Tombol **Reset Filter** saat ada filter/pencarian aktif.

### Iterasi 3 — Manajemen Data: Ekspor CSV, Ekspor JSON & Reset Contoh (`fitur/kelola-data-ekspor`)
- **`src/components/DataActions.jsx`**:
  - Menerima props: `items`, `onRestoreSample`, `onClearAll`, `onImportItems`.
  - Tombol **Ekspor CSV** untuk mengunduh laporan inventaris yang dapat dibuka di Excel/Sheets.
  - Tombol **Ekspor JSON** untuk pencadangan (*backup*) struktur data lengkap.
  - Tombol **Impor JSON** untuk memulihkan data dengan validasi skema objek wajib (bagian 4).
  - Tombol **Muat Data Contoh** dan **Kosongkan Daftar** dengan konfirmasi pengguna.
  - Menampilkan umpan balik status singkat (berhasil/gagal).

## 4. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `items` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "name": "Laptop Asus Zenbook 14",
  "category": "Elektronik",
  "quantity": 1,
  "price": 14500000,
  "condition": "Baik",
  "location": "Meja Belajar",
  "purchaseDate": "2025-09-12"
}
```

### Aturan Nilai Properti
| Kunci | Tipe | Keterangan / Nilai Valid |
|---|---|---|
| `id` | `number` | Timestamp unik (`Date.now()`) atau ID unik numerik untuk data awal |
| `name` | `string` | Wajib, trimmed, panjang 1–60 karakter |
| `category` | `string` | Salah satu dari: `"Elektronik"`, `"Buku"`, `"Perabot"`, `"Aksesori"`, `"Lainnya"` |
| `quantity` | `number` | Bilangan bulat `>= 1` |
| `price` | `number` | Bilangan `>= 0` (dalam Rupiah) |
| `condition` | `string` | Salah satu dari: `"Baik"`, `"Perlu Servis"`, `"Rusak"` |
| `location` | `string` | Lokasi penyimpanan (opsional, maks. 40 karakter) |
| `purchaseDate` | `string` | Format `YYYY-MM-DD` |

## 5. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array `items` **wajib immutable** (`[...items, newItem]`, `.map()`, `.filter()`).
2. Data `items` tersimpan dan dimuat otomatis dari `localStorage` dengan kunci `"inventaris-pribadi-items"`.
3. Seluruh fitur Iterasi 0 sampai Iterasi 3 berjalan tanpa error runtime di console browser.
4. Kalkulasi subtotal dan total nilai aset selalu akurat terhadap perubahan jumlah, harga, penambahan, pengeditan, dan penghapusan barang.
5. Proyek lolos `npm run build` tanpa error maupun warning.
6. Aplikasi responsif pada layar desktop maupun ponsel.
7. Riwayat Git memiliki minimal 3 *feature branch* / PR terpisah dan minimal 1 resolusi *merge conflict*.
