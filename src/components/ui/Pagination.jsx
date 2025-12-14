import React from "react";

export default function Pagination({ totalPages, currentPage, onPageChange }) {
  if (totalPages <= 1) return null;

  const pageNumbers = [];
  const maxButtons = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
  let endPage = Math.min(totalPages, startPage + maxButtons - 1);

  if (endPage - startPage < maxButtons - 1) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const baseClasses =
    "px-3 py-1 rounded-lg transition-colors duration-150 border border-slate-700";
  const activeClasses = "bg-yellow-600 text-white font-bold";
  const normalClasses = "bg-slate-800 text-slate-300 hover:bg-slate-700";
  const disabledClasses = "bg-slate-900 text-slate-600 cursor-not-allowed";

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${baseClasses} ${
          currentPage === 1 ? disabledClasses : normalClasses
        }`}
      >
        <span className="sr-only">Previous</span>
        &larr;
      </button>

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`${baseClasses} ${
            number === currentPage ? activeClasses : normalClasses
          }`}
        >
          {number}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${baseClasses} ${
          currentPage === totalPages ? disabledClasses : normalClasses
        }`}
      >
        <span className="sr-only">Next</span>
        &rarr;
      </button>
    </div>
  );
}
