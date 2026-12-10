const dataAwal = [
  {
    id: 1,
    nama: 'Seminar Nasional AI & Cloud Computing',
    kategori: 'Seminar',
    tanggal: '2026-12-18',
    lokasi: 'Aula Utama Kampus',
    kuota: 150,
    dibuka: true,
  },
  {
    id: 2,
    nama: 'Workshop Next.js 16 & REST API',
    kategori: 'Workshop',
    tanggal: '2026-12-20',
    lokasi: 'Lab Teknik Informatika',
    kuota: 40,
    dibuka: true,
  },
  {
    id: 3,
    nama: 'Lomba UI/UX Hackathon Mahasiswa',
    kategori: 'Kompetisi',
    tanggal: '2026-12-22',
    lokasi: 'Gedung Pascasarjana Lt. 3',
    kuota: 80,
    dibuka: false,
  },
  {
    id: 4,
    nama: 'Pentas Seni & Expo UKM Kampus',
    kategori: 'UKM & Seni',
    tanggal: '2026-12-28',
    lokasi: 'Lapangan Kampus IV',
    kuota: 300,
    dibuka: true,
  },
];

if (!globalThis.daftarEventStore) {
  globalThis.daftarEventStore = [...dataAwal];
}

export function getSemuaEvent() {
  return globalThis.daftarEventStore;
}

export function setSemuaEvent(daftarBaru) {
  globalThis.daftarEventStore = daftarBaru;
}
