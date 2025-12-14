import { useState } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../services/api";
import useFetch from "../hooks/useFetch";
import Card from "../components/ui/Card";
import Pagination from "../components/ui/Pagination";

export default function Movies() {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: movies,
    loading,
    error,
    totalPages,
  } = useFetch(getMovies, [], { page: currentPage });

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) return <div className="p-6">Movies Loading...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-300">Movies</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((m) => {
          const attributes = m.attributes || {};

          return (
            <Card
              key={m.id}
              to={`/movies/${m.id}`}
              title={attributes.title || attributes.name || "Unknown"}
              description={`Released: ${
                attributes.release_date || attributes.released || "—"
              }`}
              badge={
                attributes.running_time
                  ? `${attributes.running_time} min`
                  : null
              }
            />
          );
        })}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
