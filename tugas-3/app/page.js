// app/page.js
import Link from 'next/link';
import { daftarProduk, formatRupiah } from '@/data/produk';

export default function HomePage() {
  const produkUnggulan = daftarProduk.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-sm sm:p-10">
        <span className="inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-200">
          Katalog Periferal &amp; Desk Setup
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Lengkapi Setup Kerja dengan Gear Terbaik
        </h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Temukan keyboard mekanikal, monitor QHD, perangkat audio nirkabel, dan
          aksesoris produktivitas bergaransi resmi untuk menunjang aktivitas
          kuliah dan kerja.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/produk"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Jelajahi Katalog Produk
          </Link>
          <Link
            href="/tentang"
            className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Tentang GearLoka
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Produk Unggulan</h2>
          <Link
            href="/produk"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Lihat Semua Produk &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {produkUnggulan.map((produk) => (
            <Link
              key={produk.id}
              href={`/produk/${produk.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                {produk.ikon}
              </div>
              <span className="mt-4 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {produk.kategori}
              </span>
              <h3 className="mt-2 font-semibold text-slate-900 group-hover:text-indigo-600">
                {produk.nama}
              </h3>
              <p className="mt-1 text-sm font-bold text-indigo-600">
                {formatRupiah(produk.harga)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold text-slate-900">Garansi Resmi</h3>
          <p className="mt-1 text-sm text-slate-600">
            Seluruh produk dilengkapi garansi distributor resmi minimal 1 tahun.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold text-slate-900">Pengiriman Aman</h3>
          <p className="mt-1 text-sm text-slate-600">
            Gratis bubble wrap tebal dan asuransi pengiriman ke seluruh Indonesia.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold text-slate-900">Konsultasi Setup</h3>
          <p className="mt-1 text-sm text-slate-600">
            Bisa konsultasi kecocokan perangkat sebelum membeli di halaman kontak.
          </p>
        </div>
      </section>
    </div>
  );
}
