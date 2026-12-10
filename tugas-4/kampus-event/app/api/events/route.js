import { NextResponse } from 'next/server';
import { getSemuaEvent } from '@/lib/eventStore';

// GET /api/events, /api/events?cari=..., atau /api/events?kategori=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaEvent();

  if (kataKunci) {
    hasil = hasil.filter(
      (ev) =>
        ev.nama.toLowerCase().includes(kataKunci) ||
        ev.lokasi.toLowerCase().includes(kataKunci)
    );
  }

  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (ev) => ev.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/events untuk menambahkan event kampus baru
export async function POST(request) {
  try {
    const body = await request.json();
    const nama = (body.nama || '').trim();
    const kategori = (body.kategori || 'Seminar').trim();
    const tanggal = (body.tanggal || '').trim();
    const lokasi = (body.lokasi || '').trim();
    const kuota = Number(body.kuota);

    if (!nama || !tanggal || !lokasi || !kuota || kuota <= 0) {
      return NextResponse.json(
        {
          pesan:
            'Nama event, tanggal, lokasi, dan kuota lebih dari 0 wajib diisi.',
        },
        { status: 400 }
      );
    }

    const daftarEvent = getSemuaEvent();
    const idBaru =
      daftarEvent.length > 0
        ? Math.max(...daftarEvent.map((ev) => ev.id)) + 1
        : 1;

    const eventBaru = {
      id: idBaru,
      nama,
      kategori,
      tanggal,
      lokasi,
      kuota,
      dibuka: true,
    };

    daftarEvent.push(eventBaru);

    return NextResponse.json(
      { pesan: 'Event kampus berhasil ditambahkan.', data: eventBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
