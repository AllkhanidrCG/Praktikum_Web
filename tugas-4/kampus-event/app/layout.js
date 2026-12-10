import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'KampusEvent — Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                KE
              </span>
              <span>KampusEvent</span>
            </Link>
            <div className="flex gap-6 text-sm font-semibold text-slate-600">
              <Link href="/" className="hover:text-indigo-600">
                Katalog Event
              </Link>
              <Link href="/referensi" className="hover:text-indigo-600">
                Referensi Topik (API Publik)
              </Link>
              <Link
                href="/api/events"
                target="_blank"
                className="hover:text-indigo-600"
              >
                JSON API
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}
