import { Link } from 'react-router-dom';
import { formatRupiah } from '../data/assets';

function AssetCard({ asset }) {
  return (
    <article className="bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 overflow-hidden flex flex-col">
      <div
        className={`h-40 bg-gradient-to-br ${asset.badgeColor} p-5 flex flex-col justify-between text-white`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider bg-black/25 px-3 py-1 rounded-full">
            {asset.category}
          </span>
          <span className="text-xs font-medium bg-white/15 px-2.5 py-0.5 rounded-md">
            {asset.version}
          </span>
        </div>

        <div>
          <p className="text-xs opacity-85">{asset.format}</p>
          <h3 className="text-lg font-extrabold leading-tight line-clamp-1">
            {asset.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
          <span>Oleh: {asset.creator}</span>
          <span className="font-semibold text-emerald-600">Rating {asset.rating}/5</span>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed mb-4 flex-1 line-clamp-3">
          {asset.description}
        </p>

        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
          <span className="text-base font-bold text-zinc-900">
            {formatRupiah(asset.price)}
          </span>
          <Link
            to={`/katalog/${asset.id}`}
            className="bg-zinc-900 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </article>
  );
}

export default AssetCard;