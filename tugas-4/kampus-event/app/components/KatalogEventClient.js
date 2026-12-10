'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Seminar', 'Workshop', 'Kompetisi', 'UKM & Seni'];

export default function KatalogEventClient() {
  const [daftarEvent, setDaftarEvent] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');

  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Seminar');
  const [tanggal, setTanggal] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [kuota, setKuota] = useState('');

  const [editId, setEditId] = useState(null);
  const [editKuota, setEditKuota] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatEvent(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const query = params.toString();
      const res = await fetch(query ? `/api/events?${query}` : '/api/events');
      if (!res.ok) throw new Error('Gagal memuat daftar event kampus.');
      const json = await res.json();
      setDaftarEvent(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatEvent('', 'Semua');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    setPesanSukses('');

    const res = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama,
        kategori,
        tanggal,
        lokasi,
        kuota: Number(kuota),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan event.');
      return;
    }

    setNama('');
    setTanggal('');
    setLokasi('');
    setKuota('');
    setPesanSukses(json.pesan || 'Event berhasil ditambahkan.');
    muatEvent(cari, filterKategori);
  }

  async function handleToggleStatus(ev) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/events/${ev.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dibuka: !ev.dibuka }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal mengubah status event.');
      return;
    }
    setPesanSukses(json.pesan);
    muatEvent(cari, filterKategori);
  }

  async function handleSimpanKuota(id) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/events/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kuota: Number(editKuota) }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui kuota event.');
      return;
    }
    setEditId(null);
    setEditKuota('');
    setPesanSukses(json.pesan);
    muatEvent(cari, filterKategori);
  }

  async function handleHapus(id) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/events/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menghapus event.');
      return;
    }
    setPesanSukses(json.pesan);
    muatEvent(cari, filterKategori);
  }

  const totalDibuka = daftarEvent.filter((ev) => ev.dibuka).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Manajemen Daftar Event Kampus
          </h1>
          <p className="text-sm text-slate-600">
            Kelola jadwal seminar, workshop, kompetisi, dan expo UKM melalui Route Handler{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              /api/events
            </code>
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-slate-900">
              {daftarEvent.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              TOTAL EVENT
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-emerald-700">
              {totalDibuka}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              DIBUKA
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-amber-700">
              {daftarEvent.length - totalDibuka}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              DITUTUP
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Event */}
      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-slate-900">
          Tambah Event Kampus Baru (POST /api/events)
        </h2>
        <div className="grid gap-3 md:grid-cols-5">
          <input
            type="text"
            placeholder="Nama event (mis. Kuliah Umum)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm md:col-span-2"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            <option value="Seminar">Seminar</option>
            <option value="Workshop">Workshop</option>
            <option value="Kompetisi">Kompetisi</option>
            <option value="UKM & Seni">UKM & Seni</option>
          </select>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Kuota peserta"
            value={kuota}
            onChange={(e) => setKuota(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Lokasi acara (mis. Aula Fakultas Teknik)"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            + Simpan Event
          </button>
        </div>
      </form>

      {/* Pencarian & Filter Kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama event atau lokasi..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muatEvent(cari, filterKategori)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muatEvent(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {pesanSukses && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          {pesanSukses}
        </p>
      )}

      {/* Daftar Kartu Event */}
      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/events...</p>
      ) : daftarEvent.length === 0 ? (
        <p className="text-sm text-slate-500">
          Tidak ada event kampus yang cocok dengan pencarian.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarEvent.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                    {ev.kategori}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      ev.dibuka
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ev.dibuka ? 'Pendaftaran Dibuka' : 'Ditutup'}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-slate-900">
                  {ev.nama}
                </h3>
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <p>Tanggal: {ev.tanggal}</p>
                  <p>Lokasi: {ev.lokasi}</p>
                  <p className="font-semibold text-slate-800">
                    Kuota: {ev.kuota} peserta
                  </p>
                </div>
              </div>

              {editId === ev.id ? (
                <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                  <input
                    type="number"
                    value={editKuota}
                    onChange={(e) => setEditKuota(e.target.value)}
                    placeholder="Kuota baru"
                    className="w-28 rounded-lg border border-slate-300 px-2.5 py-1 text-xs"
                  />
                  <button
                    onClick={() => handleSimpanKuota(ev.id)}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Simpan
                  </button>
                  <button
                    onClick={() => {
                      setEditId(null);
                      setEditKuota('');
                    }}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  <button
                    onClick={() => handleToggleStatus(ev)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {ev.dibuka ? 'Tutup Pendaftaran (PATCH)' : 'Buka Pendaftaran (PATCH)'}
                  </button>
                  <button
                    onClick={() => {
                      setEditId(ev.id);
                      setEditKuota(String(ev.kuota));
                    }}
                    className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    Edit Kuota (PATCH)
                  </button>
                  <button
                    onClick={() => handleHapus(ev.id)}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    Hapus (DELETE)
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
