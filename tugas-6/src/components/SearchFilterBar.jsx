// src/components/SearchFilterBar.jsx — Bilah pencarian, filter kategori/kondisi, dan urutan
import { CATEGORIES, CONDITIONS } from '../utils/format.js';

function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedCondition,
  onConditionChange,
  sortBy,
  onSortChange,
  onResetFilters,
}) {
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'Semua' ||
    selectedCondition !== 'Semua' ||
    sortBy !== 'newest';

  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <input
          className="input search-input"
          type="search"
          placeholder="Cari nama barang, kategori, atau lokasi..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Cari barang inventaris"
        />

        <select
          className="select toolbar-select"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          aria-label="Filter kategori"
        >
          <option value="Semua">Semua Kategori</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          className="select toolbar-select"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          aria-label="Urutkan barang"
        >
          <option value="newest">Urut: Terbaru</option>
          <option value="name-asc">Urut: Nama (A–Z)</option>
          <option value="value-desc">Urut: Nilai Tertinggi</option>
          <option value="qty-desc">Urut: Jumlah Terbanyak</option>
        </select>

        {hasActiveFilter && (
          <button
            type="button"
            className="tombol tombol-outline tombol-kecil"
            onClick={onResetFilters}
          >
            Reset Filter
          </button>
        )}
      </div>

      <div className="filter-pills">
        <span className="filter-label">Kondisi:</span>
        {['Semua', ...CONDITIONS].map((condition) => (
          <button
            key={condition}
            type="button"
            className={`tombol tombol-filter ${selectedCondition === condition ? 'aktif' : ''}`}
            onClick={() => onConditionChange(condition)}
          >
            {condition}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilterBar;
