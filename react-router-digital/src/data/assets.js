export const assets = [
  {
    id: 1,
    name: 'Emerald Admin UI Kit',
    creator: 'AgrilBit Studio',
    category: 'UI Kit',
    format: 'Figma & Tailwind',
    fileSize: '42 MB',
    version: 'v2.1',
    rating: 4.9,
    price: 165000,
    badgeColor: 'from-emerald-600 to-teal-700',
    description:
      'Kumpulan komponen dashboard analitik dan aplikasi SaaS berbasis Figma Auto Layout yang siap dikonversi langsung ke Tailwind CSS.',
    includes: [
      '75+ komponen antarmuka responsif (chart, tabel, modal, sidebar)',
      'Sistem warna light mode dan dark mode siap pakai',
      'Panduan tipografi dan grid responsif desktop hingga mobile',
    ],
  },
  {
    id: 2,
    name: 'React SPA Boilerplate Pro',
    creator: 'ByteCraft Dev',
    category: 'Source Code',
    format: 'React + Vite (.zip)',
    fileSize: '14 MB',
    version: 'v1.6',
    rating: 4.8,
    price: 225000,
    badgeColor: 'from-zinc-800 to-emerald-900',
    description:
      'Kerangka proyek React modern yang sudah dilengkapi struktur routing modular, custom hooks untuk API, dan komponen layout siap kembangkan.',
    includes: [
      'Struktur folder terstandarisasi untuk aplikasi skala menengah',
      'Template halaman autentikasi, dashboard, dan error 404',
      'Dokumentasi instalasi dan panduan deploy ke Vercel/Netlify',
    ],
  },
  {
    id: 3,
    name: 'NeoLine 3D Icon Bundle',
    creator: 'PixelCraft ID',
    category: 'Aset Grafis',
    format: 'PNG, SVG, Blender',
    fileSize: '128 MB',
    version: 'v3.0',
    rating: 4.9,
    price: 95000,
    badgeColor: 'from-cyan-600 to-sky-700',
    description:
      'Paket 150 ikon 3D bergaya minimalis resolusi tinggi untuk mempercantik landing page, presentasi produk, maupun aplikasi mobile.',
    includes: [
      'Render PNG transparan resolusi 2000x2000 piksel',
      'File sumber Blender (.blend) agar warna dan sudut mudah diubah',
      'Kategori lengkap: teknologi, e-commerce, edukasi, dan finansial',
    ],
  },
  {
    id: 4,
    name: 'Portofolio Web Developer Kit',
    creator: 'NusaUI Lab',
    category: 'Template Web',
    format: 'HTML, CSS, React',
    fileSize: '18 MB',
    version: 'v1.4',
    rating: 4.7,
    price: 120000,
    badgeColor: 'from-teal-600 to-cyan-800',
    description:
      'Template website portofolio interaktif yang ringan dan responsif untuk memamerkan proyek coding, pengalaman, dan profil singkat.',
    includes: [
      'Bagian hero modern, galeri proyek dinamis, dan halaman detail',
      'Optimasi struktur HTML semantik serta meta tag SEO dasar',
      'Mudah dikustomisasi dengan konfigurasi warna terpusat',
    ],
  },
  {
    id: 5,
    name: 'Workspace Notion Mahasiswa IT',
    creator: 'FlowNote Studio',
    category: 'Produktivitas',
    format: 'Link Duplikasi Notion',
    fileSize: 'Cloud Template',
    version: 'v2.0',
    rating: 4.8,
    price: 55000,
    badgeColor: 'from-slate-700 to-zinc-900',
    description:
      'Sistem manajemen kuliah dan proyek coding serba rapi di Notion untuk memantau jadwal praktikum, deadline tugas, dan arsip materi.',
    includes: [
      'Pelacak deadline tugas otomatis berdasarkan tingkat prioritas',
      'Basis data mata kuliah lengkap dengan arsip catatan praktikum',
      'Tracker progres belajar bahasa pemrograman dan portofolio',
    ],
  },
  {
    id: 6,
    name: 'UI Micro-Sound & SFX Pack',
    creator: 'SonicBit Audio',
    category: 'Aset Grafis',
    format: 'WAV & MP3 (24-bit)',
    fileSize: '64 MB',
    version: 'v1.2',
    rating: 4.6,
    price: 85000,
    badgeColor: 'from-lime-600 to-emerald-700',
    description:
      'Koleksi 120 efek suara halus untuk tombol klik, notifikasi, transisi halaman, dan umpan balik interaksi pada aplikasi web maupun game.',
    includes: [
      'Kualitas audio jernih bebas noise dalam format WAV dan MP3',
      'Dikelompokkan berdasarkan aksi: klik, sukses, error, dan pop-up',
      'Lisensi bebas royalti untuk proyek pribadi maupun komersial',
    ],
  },
];

export const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);