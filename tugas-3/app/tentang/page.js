// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang GearLoka</h1>
        <p className="mt-2 text-slate-600">
          GearLoka adalah katalog produk kurasi khusus perlengkapan meja kerja,
          periferal pemrograman, dan perangkat audio untuk mahasiswa serta
          profesional kreatif.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Mengapa GearLoka?</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• Produk terkurasi dengan spesifikasi jelas dan transparan.</li>
            <li>• Jaminan barang original dan bergaransi resmi Indonesia.</li>
            <li>• Dukungan purna jual dan panduan kompatibilitas perangkat.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Lokasi Showroom</h2>
          <p className="mt-2 text-sm text-slate-600">
            Jl. Dr. Setiabudi No. 193, Kec. Sukasari, Kota Bandung, Jawa Barat
            40153.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Buka Senin – Sabtu, pukul 09.00 – 18.00 WIB.
          </p>
        </div>
      </div>

      <Link
        href="/produk"
        className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        Lihat Katalog Produk
      </Link>
    </div>
  );
}
