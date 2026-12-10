# PRAKTIKUM WEB — TUGAS PERTEMUAN 4 (MODUL 4)

**Mata Kuliah:** IF21W0508 – Praktikum Web  
**Dosen Pengampu:** R. Sandhika Galih Amalga, ST., MT.  
**Topik:** Data Fetching & Route Handlers (API) — *Daftar Event Kampus (`KampusEvent`)*

---

## Identitas Praktikan

| Field | Keterangan |
| :--- | :--- |
| **NPM** | *(Isi NPM Anda)* |
| **Nama** | *(Isi Nama Anda)* |
| **Kelas** | *(Isi Kelas Anda)* |
| **Link Github Repository** | *(Isi Link Github Repository Anda)* |

---

## Bagian 1. Screenshot Semua Kode

### 1.1 Server Store (`lib/eventStore.js`) & Route Handler Koleksi (`app/api/events/route.js`)
![Kode Server Store dan Collection Route Handler](screenshots/code_api_collection.png)

### 1.2 Dynamic Route Handler (`app/api/events/[id]/route.js`)
![Kode Dynamic Route Handler](screenshots/code_api_dynamic.png)

### 1.3 Server Component API Publik (`app/referensi/page.js`, `loading.js`, `error.js`)
![Kode Server Component Referensi](screenshots/code_referensi.png)

### 1.4 Detail Server Component & Not Found (`app/referensi/[id]/page.js`, `not-found.js`)
![Kode Detail Referensi](screenshots/code_referensi_detail.png)

### 1.5 Root Layout & Home Page (`app/layout.js`, `app/page.js`)
![Kode Layout dan Home Page](screenshots/code_layout_page.png)

### 1.6 Client Component Interaktif (`app/components/KatalogEventClient.js`)
![Kode Client Component](screenshots/code_client.png)

---

## Bagian 2. Penjelasan Kode

1. **`lib/eventStore.js` (Penyimpanan Data di Server)**  
   Menyimpan array awal berisi 4 data event kampus (`Seminar Nasional AI & Cloud Computing`, `Workshop Next.js 16 & REST API`, `Lomba UI/UX Hackathon Mahasiswa`, dan `Pentas Seni & Expo UKM Kampus`) pada objek `globalThis.daftarEventStore` agar data sementara di memori server tidak ter-reset saat *Hot Reload*. Tersedia fungsi `getSemuaEvent()` dan `setSemuaEvent(daftarBaru)`.

2. **`app/api/events/route.js` (Route Handler Koleksi `GET` & `POST`)**  
   - **`GET /api/events`**: Membaca *query parameter* `?cari=...` (pencarian berdasarkan nama event atau lokasi) dan `?kategori=...` (filter kategori), lalu mengembalikan respons JSON `{ total, data }` dengan status `200 OK`.
   - **`POST /api/events`**: Memparsing body JSON dengan `await request.json()`, memvalidasi bahwa `nama`, `tanggal`, `lokasi` tidak kosong serta `kuota > 0` (mengembalikan `400 Bad Request` jika tidak valid atau JSON rusak), lalu membuat ID baru otomatis dan mengembalikan `201 Created`.

3. **`app/api/events/[id]/route.js` (Dynamic Route Handler `GET`, `PATCH`, `DELETE`)**  
   Seluruh fungsi menggunakan `const { id } = await params;` sesuai aturan Next.js 16 dan mengecek keberadaan ID (mengembalikan `404 Not Found` jika ID tidak ditemukan):
   - **`GET /api/events/[id]`**: Mengembalikan detail 1 event (`200 OK`).
   - **`PATCH /api/events/[id]`**: Memperbarui status pendaftaran (`dibuka`), `kuota` (validasi angka `> 0`), `nama`, `lokasi`, atau `tanggal`. Jika input tidak valid, mengembalikan `400 Bad Request`.
   - **`DELETE /api/events/[id]`**: Menghapus event berdasarkan ID dari store dan mengembalikan `200 OK`.

4. **`app/referensi/page.js`, `loading.js`, `error.js`, dan `app/referensi/[id]/page.js`**  
   - **`app/referensi/page.js`**: Server Component asinkron yang mengambil data dari API publik gratis `https://dummyjson.com/posts?limit=6` dengan `{ cache: 'no-store' }`.
   - **`loading.js` & `error.js`**: Memberikan tampilan *skeleton loading* otomatis saat fetching berlangsung serta *error boundary* (`'use client'`) dengan tombol *Coba Muat Ulang* (`reset()`).
   - **`app/referensi/[id]/page.js` & `not-found.js`**: Halaman detail dinamis Server Component yang menggunakan `await params`, mengambil `https://dummyjson.com/posts/${id}`, dan memanggil `notFound()` apabila ID tidak tersedia (`404`).

5. **`app/components/KatalogEventClient.js`, `app/page.js`, dan `app/layout.js`**  
   - **`KatalogEventClient.js`**: Client Component (`'use client'`) dengan `useState` dan `useEffect` yang terhubung ke `/api/events` dan `/api/events/[id]`. Menyediakan ringkasan KPI (*Total Event*, *Dibuka*, *Ditutup*), form tambah event (`POST`), kolom pencarian dan filter kategori (`GET`), tombol ubah status & edit kuota (`PATCH`), serta tombol hapus (`DELETE`).
   - **`app/layout.js`**: Menyediakan navigasi utama ke *Katalog Event* (`/`), *Referensi Topik (API Publik)* (`/referensi`), dan *JSON API* (`/api/events`).

---

## Bagian 3. Screenshot Hasil Antarmuka

### 3.1 Halaman Utama Katalog Event Kampus (`http://localhost:3000`)
![Tampilan Katalog Event Kampus](screenshots/ui_home.png)

### 3.2 Halaman Referensi Topik — API Publik Gratis (`http://localhost:3000/referensi`)
![Tampilan Referensi Topik API Publik](screenshots/ui_referensi.png)

### 3.3 Halaman Detail Referensi Topik (`http://localhost:3000/referensi/1`)
![Tampilan Detail Referensi Topik](screenshots/ui_referensi_detail.png)

### 3.4 Output JSON Endpoint `/api/events` di Browser
![Output JSON API Events](screenshots/api_get_events.png)

### 3.5 Bukti Pengujian Seluruh Endpoint REST API (200, 201, 400, 404)
*(Koleksi Postman juga tersedia pada file `kampus-event/postman_collection.json`)*  
![Hasil Pengujian Endpoint REST API](screenshots/api_test_results.png)

---

## Bagian 4. Penjelasan Hasil Antarmuka

1. **Halaman Utama (`http://localhost:3000`)**:  
   Menampilkan *header* navigasi `KampusEvent`, ringkasan KPI (4 Total Event, 3 Dibuka, 1 Ditutup), formulir tambah event baru (`POST /api/events`), fitur pencarian & filter kategori (`Seminar`, `Workshop`, `Kompetisi`, `UKM & Seni`), serta kartu daftar event. Setiap kartu memiliki tombol interaktif untuk membuka/menutup pendaftaran (`PATCH`), mengedit kuota peserta (`PATCH`), dan menghapus event (`DELETE`) tanpa perlu *reload* halaman.

2. **Halaman Referensi Topik (`http://localhost:3000/referensi` & `/referensi/1`)**:  
   Menampilkan 6 topik artikel dari API publik `dummyjson.com/posts` yang dirender langsung di Server Component. Mengklik *Lihat Detail Topik* akan membuka halaman dinamis `/referensi/[id]` yang menampilkan isi lengkap, *tag*, jumlah *views*, *likes*, dan *dislikes*.

3. **Pengujian Endpoint REST API (`/api/events` & `/api/events/[id]`)**:  
   Seluruh skenario sukses maupun error telah diuji dan berjalan sesuai spesifikasi HTTP:
   - `GET /api/events` & `?cari=seminar` mengembalikan status **200 OK**.
   - `POST /api/events` dengan data valid mengembalikan **201 Created**, sedangkan input kosong/kuota `<= 0` ditolak dengan **400 Bad Request**.
   - `PATCH /api/events/1` berhasil memperbarui status/kuota dengan **200 OK**.
   - `DELETE /api/events/5` berhasil menghapus data (**200 OK**), dan pengujian ID fiktif `/api/events/999` mengembalikan **404 Not Found**.
