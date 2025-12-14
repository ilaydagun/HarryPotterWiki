import { useState } from "react";
import { Link } from "react-router-dom";
import { getCharacters } from "../services/api";

import useFetch from "../hooks/useFetch";
import Card from "../components/ui/Card";
import Pagination from "../components/ui/Pagination";
import SearchBar from "../components/ui/SearchBar";
import Sorter from "../components/ui/Sorter";

const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "-name", label: "Name (Z-A)" },
  { value: "house", label: "By House Name" },
  { value: "-house", label: "By House Name (Reverse)" },
];

export default function Characters() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [manualSearchTerm, setManualSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("name");

  const handleManualSearch = () => {
    setCurrentPage(1);
    setManualSearchTerm(searchTerm);
  };

  const {
    data: characters,
    loading,
    error,
    totalPages,
  } = useFetch(getCharacters, [], {
    page: currentPage,
    filter: manualSearchTerm,
    sort: sortOption,
  });

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) return <div className="p-6">Characters Loading...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-300">Characters</h1>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          handleManualSearch={handleManualSearch}
          placeholder="Search by name, house, or species..."
        />
        <Sorter
          sortOption={sortOption}
          setSortOption={setSortOption}
          options={SORT_OPTIONS}
        />
      </div>

      {characters.length === 0 && (
        <p className="text-slate-400 text-center w-full">
          No characters found matching your criteria. Please check your search
          term.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((c) => {
          const attributes = c.attributes || {};

          let primaryInfo = "";
          let badgeText = attributes.species || attributes.house;

          if (attributes.house) {
            primaryInfo = `House: ${attributes.house}`;
            badgeText = attributes.species || "Wizard";
          } else if (attributes.species) {
            primaryInfo = `Species: ${attributes.species}`;
          } else {
            primaryInfo = "No detailed information.";
          }

          return (
            <Card
              key={c.id}
              to={`/characters/${c.id}`}
              title={attributes.name || "Unknown"}
              description={primaryInfo}
              badge={badgeText || null}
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
