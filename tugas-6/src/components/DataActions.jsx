// src/components/DataActions.jsx — Manajemen cadangan data (Ekspor CSV/JSON, Impor, Reset)
import { useRef, useState } from 'react';
import { isValidItemObject } from '../utils/format.js';

function escapeCsvCell(value) {
  const stringValue = String(value ?? '');
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function DataActions({ items, onRestoreSample, onClearAll, onImportItems }) {
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    window.setTimeout(() => {
      setFeedback((current) => (current?.message === message ? null : current));
    }, 4500);
  };

  const handleExportCsv = () => {
    if (items.length === 0) {
      showFeedback('galat', 'Tidak ada data barang untuk diekspor ke CSV.');
      return;
    }

    const headers = [
      'ID',
      'Nama Barang',
      'Kategori',
      'Jumlah',
      'Harga Satuan',
      'Subtotal',
      'Kondisi',
      'Lokasi',
      'Tanggal Beli',
    ];
    const rows = items.map((item) => [
      item.id,
      item.name,
      item.category,
      item.quantity,
      item.price,
      item.quantity * item.price,
      item.condition,
      item.location || '',
      item.purchaseDate || '',
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\r\n');

    triggerDownload(`\uFEFF${csvContent}`, 'inventaris-pribadi.csv', 'text/csv;charset=utf-8;');
    showFeedback('sukses', `Berhasil mengekspor ${items.length} data barang ke inventaris-pribadi.csv.`);
  };

  const handleExportJson = () => {
    if (items.length === 0) {
      showFeedback('galat', 'Tidak ada data barang untuk dicadangkan ke JSON.');
      return;
    }

    const jsonContent = JSON.stringify(items, null, 2);
    triggerDownload(jsonContent, 'inventaris-pribadi-backup.json', 'application/json');
    showFeedback('sukses', `Cadangan JSON berisi ${items.length} data barang berhasil diunduh.`);
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        showFeedback('galat', 'Format JSON tidak valid: harus berupa array objek barang.');
        return;
      }

      const validItems = parsed.filter(isValidItemObject).map((item, idx) => ({
        id: Number.isFinite(Number(item.id)) ? Number(item.id) : Date.now() + idx,
        name: item.name.trim(),
        category: item.category,
        quantity: Number(item.quantity),
        price: Math.round(Number(item.price)),
        condition: item.condition,
        location: typeof item.location === 'string' ? item.location.trim().slice(0, 40) : '',
        purchaseDate: typeof item.purchaseDate === 'string' ? item.purchaseDate : '',
      }));

      if (validItems.length === 0) {
        showFeedback('galat', 'Tidak ada entri valid sesuai skema PRD.md di dalam berkas JSON.');
        return;
      }

      onImportItems(validItems);
      showFeedback(
        'sukses',
        `Berhasil mengimpor ${validItems.length} barang dari "${file.name}".`
      );
    } catch {
      showFeedback('galat', 'Gagal membaca berkas JSON. Pastikan format berkas benar.');
    }
  };

  const handleRestore = () => {
    const confirmed = window.confirm(
      'Muat ulang data contoh? Data saat ini akan diganti dengan data awal PRD.'
    );
    if (!confirmed) return;
    onRestoreSample();
    showFeedback('sukses', 'Data contoh awal berhasil dimuat ulang.');
  };

  const handleClear = () => {
    if (items.length === 0) return;
    const confirmed = window.confirm(
      `Kosongkan seluruh ${items.length} data barang dari localStorage?`
    );
    if (!confirmed) return;
    onClearAll();
    showFeedback('sukses', 'Seluruh data inventaris berhasil dikosongkan.');
  };

  return (
    <section className="kartu">
      <div className="data-actions-bar">
        <div>
          <h2>Manajemen Data &amp; Cadangan</h2>
          <p className="kartu-sub">
            Data tersimpan otomatis di <code>localStorage</code> dengan kunci{' '}
            <code>inventaris-pribadi-items</code>.
          </p>
        </div>

        <div className="btn-group">
          <button
            type="button"
            className="tombol tombol-sekunder tombol-kecil"
            onClick={handleExportCsv}
          >
            Ekspor CSV
          </button>
          <button
            type="button"
            className="tombol tombol-sekunder tombol-kecil"
            onClick={handleExportJson}
          >
            Ekspor JSON
          </button>
          <button
            type="button"
            className="tombol tombol-outline tombol-kecil"
            onClick={() => fileInputRef.current?.click()}
          >
            Impor JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="file-input-hidden"
            onChange={handleImportFile}
          />
          <button
            type="button"
            className="tombol tombol-outline tombol-kecil"
            onClick={handleRestore}
          >
            Data Contoh
          </button>
          <button
            type="button"
            className="tombol tombol-hapus"
            onClick={handleClear}
            disabled={items.length === 0}
          >
            Kosongkan
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`status-banner ${
            feedback.type === 'sukses' ? 'status-sukses' : 'status-galat'
          }`}
        >
          {feedback.message}
        </div>
      )}
    </section>
  );
}

export default DataActions;
