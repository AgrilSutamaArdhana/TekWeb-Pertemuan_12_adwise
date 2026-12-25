import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../data/assets';

function Home() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect dengan dependency array [] untuk fetch API publik JSONPlaceholder
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?_limit=3')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat daftar kreator digital');
        return res.json();
      })
      .then((data) => {
        setCreators(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-emerald-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-4 py-1 rounded-full mb-4">
            Single Page Application &bull; React Router DOM
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Aset &amp; Produk Digital untuk Kreator Modern
          </h1>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Eksplorasi {assets.length} produk digital pilihan mulai dari UI Kit, source code
            React, template web, hingga ikon 3D dengan navigasi instan tanpa reload.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/katalog"
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-7 py-3 rounded-xl shadow-lg transition"
            >
              Buka Katalog Digital
            </Link>
            <Link
              to="/about"
              className="border border-zinc-500 hover:bg-white hover:text-zinc-950 text-white font-semibold px-7 py-3 rounded-xl transition"
            >
              Tentang Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Keunggulan Platform */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-2">Akses Instan Multi-Halaman</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Perpindahan antar halaman Home, Katalog, Detail Produk, dan About berlangsung
              seketika berkat client-side routing React Router DOM.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-2">Filter Kategori Cepat</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Cari aset digital berdasarkan nama, format file, atau saring langsung menurut
              kategori kebutuhan proyek.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-2">Integrasi API Publik</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Menampilkan daftar kreator kontributor secara dinamis menggunakan{' '}
              <code className="text-emerald-700 font-semibold">useEffect</code> dan Fetch API.
            </p>
          </div>
        </div>
      </section>

      {/* Data Kreator dari API Publik */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zinc-900">Daftar Kreator Digital</h2>
          <p className="text-sm text-zinc-500">
            Data diambil secara langsung dari JSONPlaceholder API
          </p>
        </div>

        {loading && (
          <p className="text-center py-8 text-zinc-500 bg-white rounded-xl border border-zinc-200">
            Memuat data kreator dari API...
          </p>
        )}

        {error && (
          <p className="text-center py-6 text-red-600 bg-red-50 rounded-xl border border-red-200">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creators.map((creator) => (
              <div
                key={creator.id}
                className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-3">
                    @{creator.username}
                  </span>
                  <h4 className="text-base font-bold text-zinc-900 mb-1">{creator.name}</h4>
                  <p className="text-xs text-zinc-500 mb-3">{creator.email}</p>
                  <p className="text-sm text-zinc-600 italic">
                    &ldquo;{creator.company.catchPhrase}&rdquo;
                  </p>
                </div>
                <p className="text-xs font-semibold text-zinc-400 mt-4 pt-3 border-t border-zinc-100">
                  Studio: {creator.company.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;