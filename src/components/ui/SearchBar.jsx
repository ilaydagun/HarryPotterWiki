// src/components/ui/SearchBar.jsx
import React from "react";

// handleManualSearch: Butona basıldığında Characters.jsx'te tanımlayacağımız arama fonksiyonu
export default function SearchBar({
  searchTerm,
  setSearchTerm,
  handleManualSearch,
  placeholder = "Ara...",
}) {
  // Enter tuşuna basıldığında da aramayı tetiklemek için
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleManualSearch();
    }
  };

  return (
    // Flexbox kullanarak input ve butonu yan yana hizalıyoruz
    <div className="flex w-full md:w-1/2 mb-6 space-x-2">
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-grow p-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
      />

      {/* Arama Butonu */}
      <button
        onClick={handleManualSearch}
        className="px-4 py-2 rounded-lg bg-yellow-600 text-white font-semibold hover:bg-yellow-700 transition-colors border border-yellow-700"
      >
        Ara
      </button>
    </div>
  );
}
