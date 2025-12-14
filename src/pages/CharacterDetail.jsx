import { Link, useParams } from "react-router-dom";
import { getCharacterById } from "../services/api";
import useFetch from "../hooks/useFetch";

const DEFAULT_IMAGE_URL = "https://i.imgur.com/G5g224G.png";

export default function CharacterDetail() {
  const { id } = useParams();

  const { data: character, loading, error } = useFetch(getCharacterById, [id]);

  if (loading) return <div className="p-8 text-2xl">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-400 text-2xl">Error: {error}</div>;
  if (!character)
    return <div className="p-8 text-2xl">Character not found.</div>;

  const a = character.attributes || {};

  const characterImageUrl = a.image || DEFAULT_IMAGE_URL;

  const house = a.house;
  const species = a.species;
  const born = a.born;
  const patronus = a.patronus;
  const bloodStatus = a.blood_status;

  return (
    <div className="space-y-8 p-4">
      <Link
        className="text-lg underline text-yellow-500 hover:text-yellow-400 transition-colors inline-block"
        to="/characters"
      >
        ← Back to Characters
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex justify-center">
          <img
            src={characterImageUrl}
            alt={`Image of ${a.name || "the character"}`}
            className="w-full max-w-xs md:max-w-sm lg:max-w-none rounded-xl shadow-2xl border-4 border-yellow-700/50 object-cover"
          />
        </div>

        <section className="lg:col-span-2 parchment p-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-yellow-300 mb-4">
            {a.name || "Unknown"}
          </h1>

          <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
            {house && (
              <span className="hp-pill bg-slate-700/50">House: {house}</span>
            )}
            {species && <span className="hp-pill">Species: {species}</span>}
            {bloodStatus && (
              <span className="hp-pill bg-slate-700/50">
                Blood Status: {bloodStatus}
              </span>
            )}
          </div>

          {a.description && (
            <div className="space-y-4 text-slate-300">
              <h2 className="text-2xl font-semibold border-b border-slate-700 pb-2 text-yellow-100">
                Biography
              </h2>
              <p className="leading-relaxed">{a.description}</p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-800 text-slate-400 text-sm space-y-1">
            {born && (
              <p>
                <span className="text-slate-500 font-medium">Born:</span> {born}
              </p>
            )}
            {patronus && (
              <p>
                <span className="text-slate-500 font-medium">Patronus:</span>{" "}
                {patronus}
              </p>
            )}
            {a.wands && a.wands.length > 0 && (
              <p>
                <span className="text-slate-500 font-medium">Wands:</span>{" "}
                {a.wands.join(", ")}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
