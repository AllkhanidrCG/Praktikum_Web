// components/TombolKeranjang.jsx
'use client';

import { useState } from 'react';
import { formatRupiah } from '@/data/produk';

export default function TombolKeranjang({ namaProduk, harga }) {
  const [jumlah, setJumlah] = useState(1);
  const [tersimpan, setTersimpan] = useState(false);

  const subtotal = harga * jumlah;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-lg border border-slate-300 bg-white">
          <button
            type="button"
            onClick={() => setJumlah((prev) => Math.max(1, prev - 1))}
            className="cursor-pointer px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
            aria-label="Kurangi jumlah"
          >
            -
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-slate-900">
            {jumlah}
          </span>
          <button
            type="button"
            onClick={() => setJumlah((prev) => prev + 1)}
            className="cursor-pointer px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
            aria-label="Tambah jumlah"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={() => setTersimpan((prev) => !prev)}
          className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
            tersimpan
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-500'
          }`}
        >
          {tersimpan ? '✓ Ditambahkan ke Keranjang' : '+ Tambah ke Keranjang'}
        </button>
      </div>

      <p className="text-sm text-slate-600">
        Subtotal ({jumlah} unit <strong>{namaProduk}</strong>):{' '}
        <span className="font-bold text-slate-900">{formatRupiah(subtotal)}</span>
      </p>
    </div>
  );
}
