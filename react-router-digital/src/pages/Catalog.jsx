import { useState, useEffect } from 'react';
import { assets as initialAssets } from '../data/assets';
import AssetCard from '../components/AssetCard';

function Catalog() {
  const [assetData, setAssetData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // useEffect dengan dependency array [] untuk simulasi loading katalog
  useEffect(() => {
    const timer = setTimeout(() => {
      setAssetData(initialAssets);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    'Semua',
    'UI Kit',
    'Source Code',
    'Template Web',
    'Aset Grafis',
    'Produktivitas',
  ];

  const filteredAssets = assetData.filter((item) => {
    const matchCategory =
      selectedCategory === 'Semua' || item.category === selectedCategory;
    const keyword = search.toLowerCase();
    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.format.toLowerCase().includes(keyword) ||
      item.creator.toLowerCase().includes(keyword);
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-zinc-900 mb-2">
          Katalog Produk Digital
        </h1>
        <p className="text-zinc-600">
          Pilih produk digital untuk melihat rincian format file, isi paket, dan spesifikasinya.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama produk, format (Figma, React), atau kreator..."
          className="w-full md:w-80 px-4 py-2.5 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Produk Digital */}
      {loading ? (
        <div className="text-center py-16 text-zinc-500">Memuat katalog produk digital...</div>
      ) : filteredAssets.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-zinc-300">
          <p className="text-zinc-700 font-semibold mb-2">Produk digital tidak ditemukan</p>
          <p className="text-sm text-zinc-500">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalog;