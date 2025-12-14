import { Link, useParams } from "react-router-dom";
import { getPotionById } from "../services/api";
import useFetch from "../hooks/useFetch";

const DEFAULT_IMAGE_URL = "https://i.imgur.com/s6wE2qA.png";

export default function PotionDetail() {
  const { id } = useParams();
  const { data: potion, loading, error } = useFetch(getPotionById, [id]);

  if (loading) return <div className="p-8 text-2xl">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-400 text-2xl">Error: {error}</div>;
  if (!potion) return <div className="p-8 text-2xl">Potion not found.</div>;

  const a = potion.attributes || {};

  const title = a.name || "Unknown";
  const effect = a.effect || a.description;
  const difficulty = a.difficulty;
  const characteristics = a.characteristics;
  const ingredients = a.ingredients;

  return (
    <div className="space-y-8 p-4">
      <Link
        className="text-lg underline text-yellow-500 hover:text-yellow-400 transition-colors inline-block"
        to="/potions"
      >
        ← Back to Potions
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
            {effect && (
              <span className="hp-pill bg-slate-700/50">Effect: {effect}</span>
            )}
            {difficulty && (
              <span className="hp-pill">Difficulty: {difficulty}</span>
            )}
          </div>

          <div className="space-y-4 text-slate-300">
            <h2 className="text-2xl font-semibold border-b border-slate-700 pb-2 text-yellow-100">
              Description
            </h2>
            {characteristics && (
              <p className="leading-relaxed">{characteristics}</p>
            )}
            {ingredients && (
              <p className="leading-relaxed mt-4">
                <span className="text-slate-500 font-medium">Ingredients:</span>{" "}
                {ingredients}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
