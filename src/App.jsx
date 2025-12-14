import { Routes, Route, Link, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Characters from "./pages/Characters";
import CharacterDetail from "./pages/CharacterDetail";
import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Spells from "./pages/Spells";
import SpellDetail from "./pages/SpellDetail";
import Potions from "./pages/Potions";
import PotionDetail from "./pages/PotionDetail";
import NotFound from "./pages/NotFound";

export default function App() {
  const navClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition-colors duration-150 ${
      isActive
        ? "bg-yellow-800/50 text-yellow-300 font-medium"
        : "hover:bg-slate-800 text-slate-300 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-bold tracking-tight text-xl text-yellow-300"
          >
            Harry Potter Wiki
          </Link>

          <nav className="flex gap-1 text-sm">
            <NavLink className={navClass} to="/characters">
              Characters
            </NavLink>
            <NavLink className={navClass} to="/movies">
              Movies
            </NavLink>
            <NavLink className={navClass} to="/books">
              Books
            </NavLink>
            <NavLink className={navClass} to="/spells">
              Spells
            </NavLink>
            <NavLink className={navClass} to="/potions">
              Potions
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/characters/:id" element={<CharacterDetail />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/spells" element={<Spells />} />
          <Route path="/spells/:id" element={<SpellDetail />} />
          <Route path="/potions" element={<Potions />} />
          <Route path="/potions/:id" element={<PotionDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-800 mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500 text-center">
          İlayda Gün 14-12-2025
        </div>
      </footer>
    </div>
  );
}
