import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import brain from "../assets/brain-illustration-12-svgrepo-com.svg";
import LogoutButton from "../Components/LogoutButton";
import ToogleButton from "../Components/ToogleButton";
import { MdMenu, MdClose, MdAdd } from "react-icons/md";

const NavItems = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2.5 group">
          <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-100 dark:border-indigo-500/20">
            <img src={brain} className="w-7 h-7 dark:invert" alt="Second Brain logo" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              YOUR IDEA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Second Brain
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {NavItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            to="/create"
            className="ml-1 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/20 transition-all"
          >
            <MdAdd size={18} />
            <span>New Idea</span>
          </Link>

          <div className="h-5 w-px bg-slate-200 dark:bg-white/10 mx-2" />

          <ToogleButton />
          <LogoutButton />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ToogleButton />
          <button
            type="button"
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-4 pb-4 pt-2 bg-white dark:bg-[#0B0F19] border-t border-slate-200/80 dark:border-white/10">
          {NavItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium ${
                  active
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/create"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white"
          >
            <MdAdd size={18} />
            <span>New Idea</span>
          </Link>
          <div className="pt-1 border-t border-slate-200/70 dark:border-white/10">
            <LogoutButton />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
