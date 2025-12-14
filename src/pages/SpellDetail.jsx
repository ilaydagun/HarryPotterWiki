import { Link, useParams } from "react-router-dom";
import { getSpellById } from "../services/api";
import useFetch from "../hooks/useFetch";

const DEFAULT_IMAGE_URL = "https://i.imgur.com/N8d3x2z.png";

export default function SpellDetail() {
  const { id } = useParams();
  const { data: spell, loading, error } = useFetch(getSpellById, [id]);

  if (loading) return <div className="p-8 text-2xl">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-400 text-2xl">Error: {error}</div>;
  if (!spell) return <div className="p-8 text-2xl">Spell not found.</div>;

  const a = spell.attributes || {};

  const title = a.name || "Unknown";
  const category = a.category || a.type;
  const effect = a.effect || a.description;
  const incantation = a.incantation;
  const light = a.light;
  const hand = a.hand;

  return (
    <div className="space-y-8 p-4">
      <Link
        className="text-lg underline text-yellow-500 hover:text-yellow-400 transition-colors inline-block"
        to="/spells"
      >
        ← Back to Spells
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex justify-center">
          <img
            src={a.image || DEFAULT_IMAGE_URL}
            alt={`Image of ${title}`}
            className="w-full max-w-xs md:max-w-sm lg:max-w-none rounded-xl shadow-2xl border-4 border-yellow-700/50 object-cover"
          />
        </div>

        <section className="lg:col-span-2 parchment p-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-yellow-300 mb-4">
            {title}
          </h1>

          <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
            {category && (
              <span className="hp-pill bg-slate-700/50">
                Category: {category}
              </span>
            )}
            {incantation && (
              <span className="hp-pill">Incantation: {incantation}</span>
            )}
            {light && (
              <span className="hp-pill bg-slate-700/50">Light: {light}</span>
            )}
          </div>

          <div className="space-y-4 text-slate-300">
            <h2 className="text-2xl font-semibold border-b border-slate-700 pb-2 text-yellow-100">
              Effect
            </h2>
            {effect && <p className="leading-relaxed">{effect}</p>}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-slate-400 text-sm space-y-1">
            {hand && (
              <p>
                <span className="text-slate-500 font-medium">
                  Hand Movement:
                </span>{" "}
                {hand}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
