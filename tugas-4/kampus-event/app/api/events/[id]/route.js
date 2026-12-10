import { NextResponse } from 'next/server';
import { getSemuaEvent, setSemuaEvent } from '@/lib/eventStore';

// GET /api/events/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const event = getSemuaEvent().find((ev) => ev.id === Number(id));

  if (!event) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: event }, { status: 200 });
}

// PATCH /api/events/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const event = getSemuaEvent().find((ev) => ev.id === Number(id));

  if (!event) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    let adaPerubahan = false;

    if (typeof body.dibuka === 'boolean') {
      event.dibuka = body.dibuka;
      adaPerubahan = true;
    }

    if (body.kuota !== undefined) {
      const kuotaBaru = Number(body.kuota);
      if (Number.isNaN(kuotaBaru) || kuotaBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Kuota event harus berupa angka lebih dari 0.' },
          { status: 400 }
        );
      }
      event.kuota = kuotaBaru;
      adaPerubahan = true;
    }

    if (typeof body.nama === 'string' && body.nama.trim()) {
      event.nama = body.nama.trim();
      adaPerubahan = true;
    }

    if (typeof body.lokasi === 'string' && body.lokasi.trim()) {
      event.lokasi = body.lokasi.trim();
      adaPerubahan = true;
    }

    if (typeof body.tanggal === 'string' && body.tanggal.trim()) {
      event.tanggal = body.tanggal.trim();
      adaPerubahan = true;
    }

    if (!adaPerubahan) {
      return NextResponse.json(
        { pesan: 'Tidak ada field valid yang dikirim untuk diperbarui.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { pesan: 'Data event berhasil diperbarui.', data: event },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/events/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarEvent = getSemuaEvent();
  const ada = daftarEvent.some((ev) => ev.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaEvent(daftarEvent.filter((ev) => ev.id !== Number(id)));

  return NextResponse.json(
    { pesan: `Event dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
