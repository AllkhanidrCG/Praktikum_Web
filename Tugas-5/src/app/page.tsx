import { Suspense } from "react";
import Link from "next/link";
import {
  createInventoryItem,
  deleteInventoryItem,
  getInventoryItems,
  updateInventoryItem,
} from "./actions";

const categoryOptions = ["Komputer", "Jaringan", "Elektronik", "Furniture", "Lainnya"];
const conditionOptions = ["Baik", "Perlu Perbaikan", "Rusak"];

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function conditionClass(condition: string) {
  if (condition === "Baik") return "condition condition-good";
  if (condition === "Perlu Perbaikan") return "condition condition-repair";
  return "condition condition-damaged";
}

async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const items = await getInventoryItems(q);
  const totalUnits = items.reduce((total, item) => total + item.quantity, 0);
  const availableCount = items.filter((item) => item.isAvailable).length;
  const repairCount = items.filter((item) => item.condition !== "Baik").length;

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="LabStock beranda">
          <span className="brand-mark" aria-hidden="true">
            L
          </span>
          <span>
            <strong>LabStock</strong>
            <small>LABORATORY INVENTORY</small>
          </span>
        </Link>
        <div className="topbar-right">
          <span className="connection-dot" />
          <span>Panel Inventaris</span>
          <span className="avatar">LA</span>
        </div>
      </header>

      <section className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">MANAJEMEN FASILITAS</p>
            <h1>Inventaris Barang Lab</h1>
            <p className="subtitle">
              Pantau aset laboratorium dan status ketersediaannya dalam satu tempat.
            </p>
          </div>
          <div className="date-chip">
            <span className="date-icon" aria-hidden="true">
              ◷
            </span>
            Data diperbarui otomatis
          </div>
        </div>

        <section className="stats-grid" aria-label="Ringkasan inventaris">
          <article className="stat-card">
            <div className="stat-icon stat-violet" aria-hidden="true">
              ▦
            </div>
            <div>
              <p>Total Jenis Barang</p>
              <strong>{items.length}</strong>
              <span>jenis inventaris</span>
            </div>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-blue" aria-hidden="true">
              ⊞
            </div>
            <div>
              <p>Total Unit</p>
              <strong>{totalUnits}</strong>
              <span>unit tercatat</span>
            </div>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-green" aria-hidden="true">
              ✓
            </div>
            <div>
              <p>Siap Digunakan</p>
              <strong>{availableCount}</strong>
              <span>jenis barang</span>
            </div>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-orange" aria-hidden="true">
              !
            </div>
            <div>
              <p>Perlu Perhatian</p>
              <strong>{repairCount}</strong>
              <span>jenis barang</span>
            </div>
          </article>
        </section>

        <div className="workspace-grid">
          <section className="panel inventory-panel">
            <div className="panel-heading inventory-heading">
              <div>
                <p className="eyebrow">DAFTAR ASET</p>
                <h2>Barang Laboratorium</h2>
                <p className="panel-description">
                  Cari, perbarui, atau kelola seluruh barang lab.
                </p>
              </div>
              <span className="record-count">{items.length} barang</span>
            </div>

            <form className="search-form" method="get">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  name="q"
                  defaultValue={q}
                  placeholder="Cari nama, kode, kategori, atau lokasi..."
                  aria-label="Cari inventaris"
                />
              </label>
              <button className="button button-muted" type="submit">
                Cari Barang
              </button>
              {q && (
                <Link className="clear-search" href="/">
                  Hapus filter
                </Link>
              )}
            </form>

            {items.length === 0 ? (
              <div className="empty-state">
                <span aria-hidden="true">⌕</span>
                <h3>{q ? "Barang tidak ditemukan" : "Belum ada data inventaris"}</h3>
                <p>
                  {q
                    ? "Coba kata kunci lain atau hapus filter pencarian."
                    : "Tambahkan barang pertama melalui formulir di sebelah kanan."}
                </p>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="inventory-table">
                  <thead>
                    <tr>
                      <th>BARANG</th>
                      <th>KATEGORI</th>
                      <th>LOKASI</th>
                      <th>JUMLAH</th>
                      <th>KONDISI</th>
                      <th>STATUS</th>
                      <th>DITERIMA</th>
                      <th>AKSI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="item-cell">
                            <span className="item-icon" aria-hidden="true">
                              {item.category === "Komputer"
                                ? "▣"
                                : item.category === "Jaringan"
                                  ? "⌘"
                                  : item.category === "Furniture"
                                    ? "▤"
                                    : "◈"}
                            </span>
                            <span>
                              <strong>{item.name}</strong>
                              <small>{item.code}</small>
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="category-chip">{item.category}</span>
                        </td>
                        <td>{item.location}</td>
                        <td>
                          <strong>{item.quantity}</strong> unit
                        </td>
                        <td>
                          <span className={conditionClass(item.condition)}>
                            <span />
                            {item.condition}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`availability ${
                              item.isAvailable ? "availability-yes" : "availability-no"
                            }`}
                          >
                            {item.isAvailable ? "Tersedia" : "Dipinjam"}
                          </span>
                        </td>
                        <td>{formatDate(item.receivedAt)}</td>
                        <td>
                          <details className="edit-details">
                            <summary aria-label={`Edit ${item.name}`}>•••</summary>
                            <div className="edit-popover">
                              <form action={updateInventoryItem} className="edit-form">
                                <input type="hidden" name="id" value={item.id} />
                                <label>
                                  Kode barang
                                  <input name="code" defaultValue={item.code} required />
                                </label>
                                <label>
                                  Nama barang
                                  <input name="name" defaultValue={item.name} required />
                                </label>
                                <label>
                                  Kategori
                                  <select name="category" defaultValue={item.category} required>
                                    {!categoryOptions.includes(item.category) && (
                                      <option value={item.category}>{item.category}</option>
                                    )}
                                    {categoryOptions.map((category) => (
                                      <option key={category}>{category}</option>
                                    ))}
                                  </select>
                                </label>
                                <label>
                                  Jumlah unit
                                  <input
                                    name="quantity"
                                    type="number"
                                    min="0"
                                    defaultValue={item.quantity}
                                    required
                                  />
                                </label>
                                <label>
                                  Lokasi
                                  <input name="location" defaultValue={item.location} required />
                                </label>
                                <label>
                                  Kondisi
                                  <select name="condition" defaultValue={item.condition} required>
                                    {conditionOptions.map((condition) => (
                                      <option key={condition}>{condition}</option>
                                    ))}
                                  </select>
                                </label>
                                <label>
                                  Tanggal diterima
                                  <input
                                    name="receivedAt"
                                    type="date"
                                    defaultValue={item.receivedAt.toISOString().slice(0, 10)}
                                    required
                                  />
                                </label>
                                <label className="checkbox-label">
                                  <input
                                    name="isAvailable"
                                    type="checkbox"
                                    defaultChecked={item.isAvailable}
                                  />
                                  Barang tersedia
                                </label>
                                <button className="button button-primary" type="submit">
                                  Simpan Perubahan
                                </button>
                              </form>
                              <form action={deleteInventoryItem}>
                                <input type="hidden" name="id" value={item.id} />
                                <button className="button button-danger" type="submit">
                                  Hapus Barang
                                </button>
                              </form>
                            </div>
                          </details>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="table-footnote">
              Menampilkan {items.length} barang
              {q ? ` untuk pencarian “${q}”` : " dari seluruh inventaris"}
            </p>
          </section>

          <aside className="panel add-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">TAMBAH DATA</p>
                <h2>Barang Baru</h2>
                <p className="panel-description">
                  Lengkapi informasi aset yang akan dicatat.
                </p>
              </div>
              <span className="add-icon" aria-hidden="true">
                +
              </span>
            </div>
            <form action={createInventoryItem} className="create-form">
              <label>
                Kode barang <span>*</span>
                <input name="code" placeholder="Contoh: LAB-006" required maxLength={30} />
              </label>
              <label>
                Nama barang <span>*</span>
                <input name="name" placeholder="Contoh: Monitor LED 24 inci" required />
              </label>
              <div className="form-row">
                <label>
                  Kategori <span>*</span>
                  <select name="category" defaultValue="" required>
                    <option value="" disabled>
                      Pilih kategori
                    </option>
                    {categoryOptions.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Jumlah unit <span>*</span>
                  <input name="quantity" type="number" min="0" placeholder="0" required />
                </label>
              </div>
              <label>
                Lokasi penyimpanan <span>*</span>
                <input name="location" placeholder="Contoh: Lab Komputer A" required />
              </label>
              <div className="form-row">
                <label>
                  Kondisi <span>*</span>
                  <select name="condition" defaultValue="Baik" required>
                    {conditionOptions.map((condition) => (
                      <option key={condition}>{condition}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Tanggal diterima <span>*</span>
                  <input name="receivedAt" type="date" required />
                </label>
              </div>
              <label className="checkbox-label create-checkbox">
                <input name="isAvailable" type="checkbox" defaultChecked />
                Barang tersedia untuk digunakan
              </label>
              <button className="button button-primary create-button" type="submit">
                <span aria-hidden="true">+</span>
                Simpan Barang
              </button>
              <p className="form-hint">
                <span>*</span> Wajib diisi. Data disimpan ke database melalui Prisma ORM.
              </p>
            </form>
          </aside>
        </div>

        <footer className="page-footer">
          <span>LabStock · Sistem Inventaris Laboratorium</span>
          <span>Dikelola oleh Laboratorium Teknik Informatika</span>
        </footer>
      </section>
    </main>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="app-shell">
          <section className="page-content">
            <p className="subtitle">Memuat data inventaris...</p>
          </section>
        </main>
      }
    >
      <InventoryPage searchParams={searchParams} />
    </Suspense>
  );
}
