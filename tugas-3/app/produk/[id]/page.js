// app/produk/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarProduk, formatRupiah } from '@/data/produk';
import TombolKeranjang from '@/components/TombolKeranjang';

export function generateStaticParams() {
  return daftarProduk.map((produk) => ({ id: produk.id }));
}

export default async function DetailProdukPage({ params }) {
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/produk"
        className="inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        &larr; Kembali ke Katalog Produk
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-4xl">
            {produk.ikon}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                {produk.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  produk.stok === 'Tersedia'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {produk.stok}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {produk.nama}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Merek: {produk.merek} &middot; {produk.garansi}
            </p>
          </div>
        </div>

        <p className="mt-5 text-2xl font-bold text-indigo-600">
          {formatRupiah(produk.harga)}
        </p>

        <p className="mt-4 leading-relaxed text-slate-700">{produk.ringkasan}</p>

        <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <strong className="text-slate-800">Spesifikasi Utama:</strong>{' '}
          {produk.spesifikasi}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolKeranjang namaProduk={produk.nama} harga={produk.harga} />
        </div>
      </article>
    </div>
  );
}
