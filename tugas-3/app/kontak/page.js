// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak &amp; Layanan Pelanggan</h1>
        <p className="mt-2 text-slate-600">
          Butuh rekomendasi periferal atau ingin menanyakan ketersediaan stok?
          Hubungi tim GearLoka melalui saluran resmi di bawah ini.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Operasional CS</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>Senin – Jumat: 09.00 – 18.00 WIB</li>
            <li>Sabtu: 09.00 – 15.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Saluran Resmi</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>Email: halo@gearloka.id</li>
            <li>WhatsApp: +62 812-3456-7890</li>
            <li>Instagram: @gearloka.store</li>
          </ul>
        </div>
      </div>

      <Link
        href="/produk"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Kembali ke Katalog Produk
      </Link>
    </div>
  );
}
