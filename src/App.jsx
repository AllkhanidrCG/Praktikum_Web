// src/App.jsx — Iterasi 1: Integrasi ItemForm dan ItemList
import { useEffect, useState } from 'react';
import './App.css';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import { SAMPLE_ITEMS } from './data/sampleItems.js';
import { CONDITIONS, STORAGE_KEY, loadItemsFromStorage } from './utils/format.js';

function App() {
  const [items, setItems] = useState(() => loadItemsFromStorage(SAMPLE_ITEMS));
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const handleSubmitItem = (itemPayload) => {
    if (editingItem) {
      setItems((prev) =>
        prev.map((item) => (item.id === editingItem.id ? itemPayload : item))
      );
      setEditingItem(null);
      return;
    }
    setItems((prev) => [itemPayload, ...prev]);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteItem = (targetItem) => {
    const confirmed = window.confirm(`Hapus barang "${targetItem.name}" dari inventaris?`);
    if (!confirmed) return;
    setItems((prev) => prev.filter((item) => item.id !== targetItem.id));
    if (editingItem && editingItem.id === targetItem.id) {
      setEditingItem(null);
    }
  };

  const handleCycleCondition = (itemId) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextIndex = (CONDITIONS.indexOf(item.condition) + 1) % CONDITIONS.length;
        return { ...item, condition: CONDITIONS[nextIndex] };
      })
    );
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
            <h2>{editingItem ? 'Edit Data Barang' : 'Tambah Barang Baru'}</h2>
            <p className="kartu-sub">Lengkapi detail barang sesuai kontrak data PRD.md.</p>
          </div>
          {editingItem && <span className="edit-indicator">Mode Edit: {editingItem.name}</span>}
        </div>
        <ItemForm
          onSubmitItem={handleSubmitItem}
          editingItem={editingItem}
          onCancelEdit={() => setEditingItem(null)}
        />
      </section>

      <section className="kartu">
        <div className="kartu-header">
          <div>
            <h2>Daftar Barang Inventaris</h2>
            <p className="kartu-sub">
              Klik badge kondisi untuk mengganti status barang secara cepat.
            </p>
          </div>
          <span className="kartu-sub">{items.length} jenis barang</span>
        </div>
        <ItemList
          items={items}
          allCount={items.length}
          onEditItem={handleEditItem}
          onDeleteItem={handleDeleteItem}
          onCycleCondition={handleCycleCondition}
        />
      </section>
    </div>
  );
}

export default App;
