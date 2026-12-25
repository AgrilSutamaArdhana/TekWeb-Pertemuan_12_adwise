function About() {
  const techStack = [
    'React',
    'Vite',
    'React Router DOM',
    'Tailwind CSS',
    'JSONPlaceholder API',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-8">
        <h1 className="text-3xl font-extrabold text-zinc-900 mb-4">Tentang AgrilBit</h1>
        <p className="text-zinc-600 leading-relaxed mb-4">
          <strong>AgrilBit</strong> adalah platform katalog produk dan aset digital berbasis
          Single Page Application (SPA) yang dibuat untuk memenuhi Tugas Praktikum 12 mata kuliah
          Teknologi Web.
        </p>
        <p className="text-zinc-600 leading-relaxed mb-8">
          Aplikasi ini menerapkan navigasi multi-halaman dengan React Router DOM, layout bersama
          menggunakan nested routes, parameter URL dinamis pada halaman detail produk, serta{' '}
          <code className="text-emerald-700 font-semibold">useEffect</code> untuk pengambilan
          data secara asinkron.
        </p>

        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-zinc-900 mb-3">Informasi Proyek</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-700">
            <p>
              <strong>Mata Kuliah:</strong> Teknologi Web
            </p>
            <p>
              <strong>Universitas:</strong> Universitas Ahmad Dahlan Yogyakarta
            </p>
            <p>
              <strong>Nama:</strong> Agril Sutama Ardhana
            </p>
            <p>
              <strong>NIM:</strong> 2500016034
            </p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-zinc-900 mb-3">Teknologi yang Digunakan</h2>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <span
              key={index}
              className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-3.5 py-1.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;