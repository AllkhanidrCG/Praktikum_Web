// src/App.jsx — Iterasi 3: Integrasi penuh seluruh modul Inventaris Pribadi (setelah resolusi konflik)
import { useEffect, useMemo, useState } from 'react';
import './App.css';
import DataActions from './components/DataActions.jsx';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import SearchFilterBar from './components/SearchFilterBar.jsx';
import SummaryStats from './components/SummaryStats.jsx';
import { SAMPLE_ITEMS } from './data/sampleItems.js';
import { CONDITIONS, STORAGE_KEY, loadItemsFromStorage } from './utils/format.js';

function App() {
  const [items, setItems] = useState(() => loadItemsFromStorage(SAMPLE_ITEMS));
  const [editingItem, setEditingItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedCondition, setSelectedCondition] = useState('Semua');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const filteredItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    const filtered = items.filter((item) => {
      const matchesKeyword =
        keyword === '' ||
        item.name.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword) ||
        (item.location || '').toLowerCase().includes(keyword);
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesCondition =
        selectedCondition === 'Semua' || item.condition === selectedCondition;
      return matchesKeyword && matchesCategory && matchesCondition;
    });

    const sorted = [...filtered];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    } else if (sortBy === 'value-desc') {
      sorted.sort((a, b) => b.quantity * b.price - a.quantity * a.price);
    } else if (sortBy === 'qty-desc') {
      sorted.sort((a, b) => b.quantity - a.quantity);
    } else {
      sorted.sort((a, b) => b.id - a.id);
    }
    return sorted;
  }, [items, searchQuery, selectedCategory, selectedCondition, sortBy]);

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

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedCondition('Semua');
    setSortBy('newest');
  };

  const handleRestoreSample = () => {
    setItems(SAMPLE_ITEMS.map((item) => ({ ...item })));
    setEditingItem(null);
    handleResetFilters();
  };

  const handleClearAll = () => {
    setItems([]);
    setEditingItem(null);
  };

  const handleImportItems = (importedItems) => {
    setItems(importedItems);
    setEditingItem(null);
    handleResetFilters();
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <div>
          <span className="header-badge">Praktikum Web — Modul 6</span>
          <h1>Inventaris Pribadi — Manajemen Aset</h1>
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

      <SummaryStats items={items} />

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
          <span className="kartu-sub">
            Menampilkan {filteredItems.length} dari {items.length} jenis barang
          </span>
        </div>

        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedCondition={selectedCondition}
          onConditionChange={setSelectedCondition}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
        />

        <ItemList
          items={filteredItems}
          allCount={items.length}
          onEditItem={handleEditItem}
          onDeleteItem={handleDeleteItem}
          onCycleCondition={handleCycleCondition}
        />
      </section>

      <DataActions
        items={items}
        onRestoreSample={handleRestoreSample}
        onClearAll={handleClearAll}
        onImportItems={handleImportItems}
      />

      <footer className="footer-app">
        Inventaris Pribadi • IF21W0508 Praktikum Web (Modul 6) • Spec-Driven Vibe Coding &amp;
        React/Vite
      </footer>
    </div>
  );
}

export default App;
