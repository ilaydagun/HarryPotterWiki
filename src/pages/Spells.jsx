import { useState } from "react";
import { getSpells } from "../services/api";
import useFetch from "../hooks/useFetch";
import Card from "../components/ui/Card";
import Pagination from "../components/ui/Pagination";

export default function Spells() {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: spells,
    loading,
    error,
    totalPages,
  } = useFetch(getSpells, [], { page: currentPage });

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) return <div className="p-6">Spells Loading...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-300">Spells</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {spells.map((s) => (
          <Card
            key={s.id}
            to={`/spells/${s.id}`}
            title={s.attributes?.name || "Unknown"}
            description={s.attributes?.effect || "Effect not available."}
            badge={s.attributes?.category || null}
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
