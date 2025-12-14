import { Link } from "react-router-dom";

function QuickLink({ to, title, desc }) {
  const cardClasses =
    "block rounded-xl p-6 bg-slate-900 border border-slate-800 transition-all duration-200 hover:bg-slate-800 hover:border-yellow-500 shadow-lg hover:shadow-xl";

  return (
    <Link to={to} className={cardClasses}>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{desc}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="p-6 space-y-8">
      <section className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700 shadow-2xl p-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-yellow-300">
          Harry Potter Wiki
        </h1>
        <p className="mt-4 text-lg text-slate-400">
          Explore the Wizarding World: characters, movies, books, spells, and
          potions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-yellow-300 border border-yellow-800">
            React
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-yellow-300 border border-yellow-800">
            Tailwind
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-yellow-300 border border-yellow-800">
            Public API
          </span>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <QuickLink
          to="/characters"
          title="Characters"
          desc="Discover detailed biographies and traits of witches, wizards, and creatures."
        />

        <QuickLink
          to="/books"
          title="Books"
          desc="Browse all seven volumes of the Harry Potter series and their summaries."
        />

        <QuickLink
          to="/movies"
          title="Movies"
          desc="Explore film adaptations, release dates, and cast information."
        />

        <QuickLink
          to="/spells"
          title="Spells"
          desc="Learn the incantations, effects, and categories of all known charms."
        />

        <QuickLink
          to="/potions"
          title="Potions"
          desc="Find ingredients and effects for various magical concoctions."
        />
      </section>
    </div>
  );
}
