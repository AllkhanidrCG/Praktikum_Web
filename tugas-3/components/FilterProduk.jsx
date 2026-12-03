// components/FilterProduk.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { formatRupiah } from '@/data/produk';

const daftarKategori = ['Semua', 'Keyboard', 'Audio', 'Monitor', 'Aksesoris'];

export default function FilterProduk({ daftarProduk }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const [kataKunci, setKataKunci] = useState('');

  const produkTersaring = daftarProduk.filter((produk) => {
    const cocokKategori =
      kategoriAktif === 'Semua' || produk.kategori === kategoriAktif;
    const cocokNama =
      produk.nama.toLowerCase().includes(kataKunci.toLowerCase()) ||
      produk.merek.toLowerCase().includes(kataKunci.toLowerCase());
    return cocokKategori && cocokNama;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {daftarKategori.map((kategori) => {
            const aktif = kategoriAktif === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setKategoriAktif(kategori)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  aktif
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {kategori}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Cari nama atau merek..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none sm:w-64"
        />
      </div>

      {produkTersaring.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Tidak ada produk yang cocok dengan filter tersebut.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {produkTersaring.map((produk) => (
            <div
              key={produk.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                    {produk.ikon}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      produk.stok === 'Tersedia'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {produk.stok}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  {produk.nama}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {produk.merek} &middot; {produk.kategori}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                  {produk.ringkasan}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-bold text-indigo-600">
                  {formatRupiah(produk.harga)}
                </span>
                <Link
                  href={`/produk/${produk.id}`}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
