// src/utils/format.js — Helper pemformatan mata uang, tanggal, dan validasi data

export const CATEGORIES = ['Elektronik', 'Buku', 'Perabot', 'Aksesori', 'Lainnya'];
export const CONDITIONS = ['Baik', 'Perlu Servis', 'Rusak'];
export const STORAGE_KEY = 'inventaris-pribadi-items';

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export function formatRupiah(amount) {
  const numericValue = Number(amount);
  if (!Number.isFinite(numericValue)) return 'Rp0';
  return rupiahFormatter.format(numericValue);
}

export function formatTanggal(dateString) {
  if (!dateString) return '-';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidItemObject(item) {
  if (!item || typeof item !== 'object') return false;
  const validName = typeof item.name === 'string' && item.name.trim().length > 0 && item.name.trim().length <= 60;
  const validCategory = CATEGORIES.includes(item.category);
  const validQuantity = Number.isInteger(Number(item.quantity)) && Number(item.quantity) >= 1;
  const validPrice = Number.isFinite(Number(item.price)) && Number(item.price) >= 0;
  const validCondition = CONDITIONS.includes(item.condition);
  return validName && validCategory && validQuantity && validPrice && validCondition;
}

export function loadItemsFromStorage(fallbackItems) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return fallbackItems;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return fallbackItems;
    return parsed;
  } catch {
    return fallbackItems;
  }
}

export function getConditionClass(condition) {
  if (condition === 'Baik') return 'badge-baik';
  if (condition === 'Perlu Servis') return 'badge-servis';
  return 'badge-rusak';
}
