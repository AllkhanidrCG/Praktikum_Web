// app/layout.js
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'GearLoka — Katalog Produk Setup & Gadget',
  description: 'Katalog produk elektronik, periferal kerja, dan aksesoris desk setup dengan Next.js 16 App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          GearLoka &copy; 2026 — Tugas Terstruktur Modul 3 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
