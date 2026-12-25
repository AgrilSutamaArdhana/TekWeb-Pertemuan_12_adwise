import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { assets, formatRupiah } from '../data/assets';

function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    const found = assets.find((item) => item.id === Number(id));
    setAsset(found || null);
  }, [id]);

  if (!asset) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Produk Tidak Ditemukan</h2>
        <p className="text-zinc-600 mb-6">
          Produk digital dengan ID &ldquo;{id}&rdquo; tidak tersedia di katalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/katalog')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
        >
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-zinc-500 mb-6">
        <Link to="/" className="hover:text-emerald-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/katalog" className="hover:text-emerald-600">
          Katalog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-800 font-medium">{asset.name}</span>
      </nav>

      {/* Kartu Detail */}
      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3">
        <div
          className={`bg-gradient-to-br ${asset.badgeColor} text-white p-8 flex flex-col justify-between min-h-[260px]`}
        >
          <span className="self-start text-xs font-bold uppercase tracking-wider bg-black/25 px-3 py-1 rounded-full">
            {asset.category}
          </span>
          <div>
            <p className="text-sm opacity-90 mb-1">{asset.format}</p>
            <h2 className="text-2xl font-extrabold leading-snug">{asset.name}</h2>
          </div>
          <div className="text-xs opacity-85 pt-4 border-t border-white/20 flex justify-between">
            <span>Versi {asset.version}</span>
            <span>Ukuran: {asset.fileSize}</span>
          </div>
        </div>

        <div className="md:col-span-2 p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h1 className="text-3xl font-extrabold text-zinc-900">{asset.name}</h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
              Rating {asset.rating} / 5.0
            </span>
          </div>

          <p className="text-zinc-500 text-sm mb-4">
            Kreator: <strong className="text-zinc-800">{asset.creator}</strong> &bull; Format:{' '}
            <strong className="text-zinc-800">{asset.format}</strong>
          </p>

          <p className="text-2xl font-extrabold text-emerald-600 mb-6">
            {formatRupiah(asset.price)}
          </p>

          <h3 className="text-base font-bold text-zinc-900 mb-2">Deskripsi Produk</h3>
          <p className="text-zinc-600 leading-relaxed mb-6">{asset.description}</p>

          <h3 className="text-base font-bold text-zinc-900 mb-2">Isi Paket Digital</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-zinc-600 mb-8">
            {asset.includes.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              &larr; Kembali
            </button>
            <Link
              to="/katalog"
              className="border border-zinc-300 hover:bg-zinc-100 text-zinc-700 text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Lihat Produk Lainnya
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetDetail;