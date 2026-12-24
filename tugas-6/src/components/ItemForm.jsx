// src/components/ItemForm.jsx — Formulir tambah & edit barang inventaris
import { useEffect, useState } from 'react';
import { CATEGORIES, CONDITIONS, formatRupiah, getTodayISO } from '../utils/format.js';

const createEmptyForm = () => ({
  name: '',
  category: 'Elektronik',
  quantity: '1',
  price: '',
  condition: 'Baik',
  location: '',
  purchaseDate: getTodayISO(),
});

function ItemForm({ onSubmitItem, editingItem, onCancelEdit }) {
  const [form, setForm] = useState(createEmptyForm);

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        category: editingItem.category,
        quantity: String(editingItem.quantity),
        price: String(editingItem.price),
        condition: editingItem.condition,
        location: editingItem.location || '',
        purchaseDate: editingItem.purchaseDate || getTodayISO(),
      });
    } else {
      setForm(createEmptyForm());
    }
  }, [editingItem]);

  const parsedQty = Number(form.quantity);
  const parsedPrice = form.price === '' ? 0 : Number(form.price);
  const nameTooLong = form.name.length > 60;
  const locationTooLong = form.location.length > 40;
  const qtyInvalid = !Number.isInteger(parsedQty) || parsedQty < 1;
  const priceInvalid = !Number.isFinite(parsedPrice) || parsedPrice < 0;
  const isInvalid =
    form.name.trim() === '' || nameTooLong || locationTooLong || qtyInvalid || priceInvalid;

  const estimatedSubtotal = !qtyInvalid && !priceInvalid ? parsedQty * parsedPrice : 0;

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isInvalid) return;

    const payload = {
      id: editingItem ? editingItem.id : Date.now(),
      name: form.name.trim(),
      category: form.category,
      quantity: parsedQty,
      price: Math.round(parsedPrice),
      condition: form.condition,
      location: form.location.trim(),
      purchaseDate: form.purchaseDate || getTodayISO(),
    };

    onSubmitItem(payload);
    setForm(createEmptyForm());
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field col-6">
          <label htmlFor="item-name">
            Nama Barang <span className="wajib">*</span>
          </label>
          <input
            id="item-name"
            className="input"
            type="text"
            placeholder="Contoh: Laptop Asus Zenbook 14"
            value={form.name}
            onChange={handleChange('name')}
          />
          {nameTooLong && (
            <p className="galat">Nama barang maksimal 60 karakter ({form.name.length}/60).</p>
          )}
        </div>

        <div className="field col-3">
          <label htmlFor="item-category">Kategori</label>
          <select
            id="item-category"
            className="select"
            value={form.category}
            onChange={handleChange('category')}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="field col-3">
          <label htmlFor="item-condition">Kondisi</label>
          <select
            id="item-condition"
            className="select"
            value={form.condition}
            onChange={handleChange('condition')}
          >
            {CONDITIONS.map((condition) => (
              <option key={condition} value={condition}>
                {condition}
              </option>
            ))}
          </select>
        </div>

        <div className="field col-2">
          <label htmlFor="item-quantity">
            Jumlah <span className="wajib">*</span>
          </label>
          <input
            id="item-quantity"
            className="input"
            type="number"
            min="1"
            step="1"
            value={form.quantity}
            onChange={handleChange('quantity')}
          />
          {qtyInvalid && <p className="galat">Minimal 1 unit bulat.</p>}
        </div>

        <div className="field col-3">
          <label htmlFor="item-price">Harga Satuan (Rp)</label>
          <input
            id="item-price"
            className="input"
            type="number"
            min="0"
            step="1000"
            placeholder="0"
            value={form.price}
            onChange={handleChange('price')}
          />
          {priceInvalid && <p className="galat">Harga tidak boleh negatif.</p>}
        </div>

        <div className="field col-4">
          <label htmlFor="item-location">Lokasi Penyimpanan</label>
          <input
            id="item-location"
            className="input"
            type="text"
            placeholder="Contoh: Meja Belajar / Rak Buku"
            value={form.location}
            onChange={handleChange('location')}
          />
          {locationTooLong && (
            <p className="galat">Lokasi maksimal 40 karakter ({form.location.length}/40).</p>
          )}
        </div>

        <div className="field col-3">
          <label htmlFor="item-date">Tanggal Beli</label>
          <input
            id="item-date"
            className="input"
            type="date"
            value={form.purchaseDate}
            onChange={handleChange('purchaseDate')}
          />
        </div>
      </div>

      <div className="form-actions">
        <span className="hint-subtotal">
          Estimasi subtotal: <strong>{formatRupiah(estimatedSubtotal)}</strong>
        </span>
        <div className="btn-group">
          {editingItem && (
            <button
              type="button"
              className="tombol tombol-outline"
              onClick={onCancelEdit}
            >
              Batal Edit
            </button>
          )}
          <button type="submit" className="tombol" disabled={isInvalid}>
            {editingItem ? 'Simpan Perubahan' : '+ Tambah Barang'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default ItemForm;
