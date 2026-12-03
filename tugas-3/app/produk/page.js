// app/produk/page.js
import { daftarProduk } from '@/data/produk';
import FilterProduk from '@/components/FilterProduk';

export default function KatalogProdukPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Katalog Produk</h1>
        <p className="mt-1 text-sm text-slate-600">
          Filter berdasarkan kategori atau cari produk untuk melihat spesifikasi
          lengkap dan estimasi harga.
        </p>
      </div>

      <FilterProduk daftarProduk={daftarProduk} />
    </div>
  );
}
