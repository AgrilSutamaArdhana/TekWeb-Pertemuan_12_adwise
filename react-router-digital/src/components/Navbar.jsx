import { NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition ${
      isActive
        ? 'bg-emerald-500 text-zinc-950 shadow-sm'
        : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
    }`;

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2.5 text-white tracking-tight">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-zinc-950 text-xs font-black">
            AB
          </span>
          <span className="text-lg font-extrabold">
            Agril<span className="text-emerald-400">Bit</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/katalog" className={navClass}>
            Katalog
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;