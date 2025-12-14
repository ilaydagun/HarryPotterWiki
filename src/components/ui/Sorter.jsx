// src/ui/Sorter.jsx
export default function Sorter({ sortOption, setSortOption, options }) {
  return (
    <div className="mb-6">
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="p-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
