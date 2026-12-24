// src/components/ItemList.jsx — Daftar kartu barang inventaris interaktif
import { formatRupiah, formatTanggal, getConditionClass } from '../utils/format.js';

function ItemList({ items, allCount, onEditItem, onDeleteItem, onCycleCondition }) {
  if (allCount === 0) {
    return (
      <div className="kosong">
        <strong>Inventaris masih kosong</strong>
        Tambahkan barang pertama Anda melalui formulir di atas atau muat data contoh.
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="kosong">
        <strong>Tidak ada barang yang cocok</strong>
        Coba ubah kata kunci pencarian atau reset filter kategori dan kondisi.
      </div>
    );
  }

  return (
    <div className="daftar-barang">
      {items.map((item) => {
        const subtotal = item.quantity * item.price;
        return (
          <article key={item.id} className="item-card">
            <div className="item-main">
              <div className="item-title-row">
                <h3 className="item-name">{item.name}</h3>
                <span className="badge badge-kategori">{item.category}</span>
                <button
                  type="button"
                  className={`badge badge-kondisi ${getConditionClass(item.condition)}`}
                  title="Klik untuk mengganti kondisi barang"
                  onClick={() => onCycleCondition(item.id)}
                >
                  {item.condition}
                </button>
              </div>
              <div className="item-meta">
                <span>Lokasi: {item.location || 'Tidak ditentukan'}</span>
                <span>Beli: {formatTanggal(item.purchaseDate)}</span>
              </div>
            </div>

            <div className="item-pricing">
              <p className="item-subtotal">{formatRupiah(subtotal)}</p>
              <p className="item-unit-detail">
                {item.quantity} unit × {formatRupiah(item.price)}
              </p>
            </div>

            <div className="item-actions">
              <button
                type="button"
                className="tombol tombol-edit"
                onClick={() => onEditItem(item)}
              >
                Edit
              </button>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteItem(item)}
              >
                Hapus
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default ItemList;
