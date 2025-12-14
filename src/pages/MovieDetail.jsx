import { Link, useParams } from "react-router-dom";
import { getMovieById } from "../services/api";
import useFetch from "../hooks/useFetch";

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, loading, error } = useFetch(getMovieById, [id]);

  if (loading) return <div className="p-8 text-2xl">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-400 text-2xl">Error: {error}</div>;
  if (!movie) return <div className="p-8 text-2xl">Movie not found.</div>;

  const a = movie.attributes || {};

  const title = a.title || a.name || "Unknown";
  const director = a.director;
  const runningTime = a.running_time;
  const releaseDate = a.release_date || a.released;

  const summaryText = a.summary || a.description;

  const detailsList = [];
  if (director) detailsList.push(`Director: ${director}`);
  if (releaseDate) detailsList.push(`Release Date: ${releaseDate}`);
  if (runningTime) detailsList.push(`Runtime: ${runningTime} min`);

  return (
    <div className="space-y-8 p-4">
      <Link
        className="text-lg underline text-yellow-500 hover:text-yellow-400 transition-colors inline-block"
        to="/movies"
      >
        ← Back to Movies
      </Link>

      <section className="parchment p-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-yellow-300 mb-4">
          {title}
        </h1>

        <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
          {releaseDate && (
            <span className="hp-pill bg-slate-700/50">
              Release Date: {releaseDate}
            </span>
          )}
          {runningTime && (
            <span className="hp-pill">Runtime: {runningTime} min</span>
          )}
          {director && (
            <span className="hp-pill bg-slate-700/50">
              Director: {director}
            </span>
          )}
        </div>

        {summaryText && (
          <div className="space-y-4 text-slate-300">
            <h2 className="text-2xl font-semibold border-b border-slate-700 pb-2 text-yellow-100">
              Summary
            </h2>
            <p className="leading-relaxed">{summaryText}</p>
          </div>
        )}

        {detailsList.length > 0 && (
          <div className="mt-6 pt-4 border-t border-slate-800 text-slate-400 text-sm space-y-1">
            {detailsList.map((detail, index) => (
              <p key={index} className="hidden">
                {detail}
              </p>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
