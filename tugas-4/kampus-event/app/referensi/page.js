import Link from 'next/link';

export default async function HalamanReferensi() {
  const res = await fetch('https://dummyjson.com/posts?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data referensi topik dari API DummyJSON.');
  }

  const hasil = await res.json();
  const daftarTopik = hasil.posts;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Referensi Topik Event Kampus (API Publik Gratis)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Data diambil langsung di Server Component dari{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              dummyjson.com/posts
            </code>
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-semibold text-indigo-600 underline hover:text-indigo-800"
        >
          Kembali ke Katalog Event
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarTopik.map((topik) => (
          <article
            key={topik.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="uppercase tracking-wide text-indigo-600">
                  {topik.tags?.[0] || 'Umum'}
                </span>
                <span>Views: {topik.views}</span>
              </div>
              <h2 className="mt-2 text-base font-bold text-slate-900">
                {topik.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {topik.body}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-500">
                Likes: {topik.reactions?.likes ?? 0}
              </span>
              <Link
                href={`/referensi/${topik.id}`}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Lihat Detail Topik &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
