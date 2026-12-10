export default function LoadingReferensi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-slate-700">
        Sedang mengambil referensi topik event dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-36 animate-pulse rounded-xl bg-slate-200"
          />
        ))}
      </div>
    </div>
  );
}
