import { useState } from "react";
import { getPotions } from "../services/api";
import useFetch from "../hooks/useFetch";
import Card from "../components/ui/Card";
import Pagination from "../components/ui/Pagination";

export default function Potions() {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: potions,
    loading,
    error,
    totalPages,
  } = useFetch(getPotions, [], { page: currentPage });

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) return <div className="p-6">Potions Loading...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-300">Potions</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {potions.map((p) => (
          <Card
            key={p.id}
            to={`/potions/${p.id}`}
            title={p.attributes?.name || "Unknown"}
            description={p.attributes?.effect || "Description not available."}
            badge={
              p.attributes?.difficulty
                ? `Difficulty: ${p.attributes.difficulty}`
                : null
            }
          />
        ))}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
