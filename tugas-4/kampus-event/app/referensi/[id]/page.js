import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailReferensiPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/posts/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail topik dari API DummyJSON.');
  }

  const topik = await res.json();

  if (!topik || !topik.id) {
    notFound();
  }

  return (
    <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap gap-2">
          {(topik.tags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
            >
              #{tag}
            </span>
          ))}
        </div>
        <span className="text-xs text-slate-500">ID Topik: {topik.id}</span>
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">{topik.title}</h1>
        <p className="leading-relaxed text-slate-700">{topik.body}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <div className="flex gap-4">
          <span>Views: {topik.views}</span>
          <span>Likes: {topik.reactions?.likes ?? 0}</span>
          <span>Dislikes: {topik.reactions?.dislikes ?? 0}</span>
        </div>
        <Link
          href="/referensi"
          className="font-semibold text-indigo-600 underline hover:text-indigo-800"
        >
          &larr; Kembali ke Daftar Referensi
        </Link>
      </div>
    </article>
  );
}
