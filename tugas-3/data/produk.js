// data/produk.js
export const daftarProduk = [
  {
    id: 'keychron-k2-pro',
    nama: 'Keychron K2 Pro Mechanical Keyboard',
    merek: 'Keychron',
    kategori: 'Keyboard',
    harga: 1650000,
    stok: 'Tersedia',
    ikon: '⌨️',
    ringkasan:
      'Keyboard mekanikal wireless 75% dengan dukungan QMK/VIA, hot-swappable switch, dan keycaps PBT double-shot.',
    spesifikasi: 'Layout 75% • Bluetooth 5.1 & USB-C • Hot-Swappable • Baterai 4000mAh',
    garansi: 'Garansi Resmi 1 Tahun',
  },
  {
    id: 'sony-wh1000xm5',
    nama: 'Sony WH-1000XM5 Wireless ANC',
    merek: 'Sony',
    kategori: 'Audio',
    harga: 4999000,
    stok: 'Tersedia',
    ikon: '🎧',
    ringkasan:
      'Headphone noise-cancelling premium dengan 8 mikrofon, kualitas panggilan jernih, dan baterai hingga 30 jam.',
    spesifikasi: 'Active Noise Cancelling • Multipoint Bluetooth • Baterai 30 Jam • Fast Charging',
    garansi: 'Garansi Resmi Sony Indonesia 1 Tahun',
  },
  {
    id: 'lg-ultragear-27',
    nama: 'LG UltraGear 27" QHD 165Hz',
    merek: 'LG Electronics',
    kategori: 'Monitor',
    harga: 3850000,
    stok: 'Tersedia',
    ikon: '🖥️',
    ringkasan:
      'Monitor IPS 27 inci resolusi QHD (2560x1440) dengan refresh rate 165Hz dan response time 1ms untuk kerja dan gaming.',
    spesifikasi: 'Panel IPS 27" QHD • 165Hz 1ms • HDR10 • sRGB 99%',
    garansi: 'Garansi Resmi LG 3 Tahun',
  },
  {
    id: 'logitech-mx-master-3s',
    nama: 'Logitech MX Master 3S',
    merek: 'Logitech',
    kategori: 'Aksesoris',
    harga: 1580000,
    stok: 'Tersedia',
    ikon: '🖱️',
    ringkasan:
      'Mouse ergonomis dengan sensor 8000 DPI yang bekerja di permukaan kaca, MagSpeed scroll wheel, dan klik senyap.',
    spesifikasi: 'Sensor 8000 DPI • Quiet Click • USB-C Quick Charge • Multi-Device 3 Perangkat',
    garansi: 'Garansi Resmi Logitech 1 Tahun',
  },
  {
    id: 'edifier-mr4-monitor',
    nama: 'Edifier MR4 Studio Monitor Speaker',
    merek: 'Edifier',
    kategori: 'Audio',
    harga: 1350000,
    stok: 'Stok Terbatas',
    ikon: '🔊',
    ringkasan:
      'Speaker monitor aktif 2.0 dengan suara flat akurat untuk produksi musik, editing video, maupun hiburan meja kerja.',
    spesifikasi: '42W RMS Total • Woofer 4 Inci • Input TRS, RCA & AUX • Mode Music & Monitor',
    garansi: 'Garansi Resmi 1 Tahun',
  },
  {
    id: 'ugreen-nexode-100w',
    nama: 'Ugreen Nexode 100W GaN Charger',
    merek: 'Ugreen',
    kategori: 'Aksesoris',
    harga: 649000,
    stok: 'Tersedia',
    ikon: '🔌',
    ringkasan:
      'Adaptor pengisi daya cepat berteknologi GaN 4-port (3x USB-C, 1x USB-A) untuk laptop, tablet, dan smartphone sekaligus.',
    spesifikasi: 'Output Maksimal 100W • 3x USB-C + 1x USB-A • Proteksi Overheat • Kompak',
    garansi: 'Garansi Resmi Ugreen 18 Bulan',
  },
];

export function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
}
