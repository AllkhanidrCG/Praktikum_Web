// src/App.jsx — Iterasi 0: Fondasi Awal Aplikasi Inventaris Pribadi
import { useEffect, useState } from 'react';
import './App.css';
import ItemForm from './components/ItemForm.jsx';
import { SAMPLE_ITEMS } from './data/sampleItems.js';
import { STORAGE_KEY, loadItemsFromStorage } from './utils/format.js';

function App() {
  const [items, setItems] = useState(() => loadItemsFromStorage(SAMPLE_ITEMS));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const handleSubmitItem = (itemPayload) => {
    setItems((prev) => [itemPayload, ...prev]);
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <div>
          <span className="header-badge">Praktikum Web — Modul 6</span>
          <h1>Inventaris Pribadi</h1>
          <p>
            Kelola daftar aset dan barang pribadi Anda secara terstruktur, terhitung otomatis,
            dan tersimpan langsung di peramban.
          </p>
        </div>
        <div className="header-meta">
          <span className="header-meta-label">Pemilik Repositori</span>
          <span className="header-meta-value">Allkhanidr Cavisya Gedalzi</span>
          <span className="header-meta-label" style={{ marginTop: '4px' }}>
            243040001 • Kelas A
          </span>
        </div>
      </header>

      <section className="kartu">
        <div className="kartu-header">
          <div>
            <h2>Tambah Barang Baru</h2>
            <p className="kartu-sub">Lengkapi detail barang sesuai kontrak data PRD.md.</p>
          </div>
        </div>
        <ItemForm onSubmitItem={handleSubmitItem} editingItem={null} onCancelEdit={() => {}} />
      </section>

      <section className="kartu">
        <p className="kartu-sub">Total barang tersimpan di localStorage: {items.length}</p>
      </section>
    </div>
  );
}

export default App;
