// src/components/SummaryStats.jsx — 4 kartu ringkasan statistik inventaris
import { formatRupiah } from '../utils/format.js';

function SummaryStats({ items }) {
  const totalJenis = items.length;
  const totalUnit = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalNilai = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const perluPerhatian = items.filter(
    (item) => item.condition === 'Perlu Servis' || item.condition === 'Rusak'
  ).length;
  const barangBaik = items.filter((item) => item.condition === 'Baik').length;

  return (
    <section className="grid-statistik" aria-label="Ringkasan Statistik Inventaris">
      <div className="stat-card">
        <p className="stat-label">Total Jenis Barang</p>
        <p className="stat-value">{totalJenis}</p>
        <p className="stat-sub">{barangBaik} jenis berkondisi Baik</p>
      </div>

      <div className="stat-card stat-unit">
        <p className="stat-label">Total Unit</p>
        <p className="stat-value">{totalUnit}</p>
        <p className="stat-sub">Akumulasi kuantitas tersimpan</p>
      </div>

      <div className="stat-card stat-nilai">
        <p className="stat-label">Total Nilai Aset</p>
        <p className="stat-value">{formatRupiah(totalNilai)}</p>
        <p className="stat-sub">Berdasarkan harga × jumlah</p>
      </div>

      <div className="stat-card stat-perhatian">
        <p className="stat-label">Perlu Perhatian</p>
        <p className="stat-value">{perluPerhatian}</p>
        <p className="stat-sub">Status Perlu Servis atau Rusak</p>
      </div>
    </section>
  );
}

export default SummaryStats;
