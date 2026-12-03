// app/produk/layout.js
export default function ProdukLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
        <p className="text-sm font-semibold text-indigo-950">
          Promo Gratis Ongkir &amp; Garansi Resmi — Berlaku untuk semua pembelian minimal Rp 500.000.
        </p>
        <p className="mt-1 text-xs text-indigo-700">
          Banner ini berasal dari Nested Layout (app/produk/layout.js), sehingga
          tampil konsisten di halaman katalog produk maupun halaman detail produk.
        </p>
      </div>
      {children}
    </section>
  );
}
