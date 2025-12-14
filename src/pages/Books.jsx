import { getBooks } from "../services/api";
import useFetch from "../hooks/useFetch";
import Card from "../components/ui/Card";

export default function Books() {
  const { data: books, loading, error } = useFetch(getBooks);

  if (loading) return <div className="p-6">Loading Books...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-300">Books</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((b) => (
          <Card
            key={b.id}
            to={`/books/${b.id}`}
            title={b.attributes?.title || b.attributes?.name || "Unknown"}
            description={
              b.attributes?.release_date
                ? `Released: ${b.attributes.release_date}`
                : b.attributes?.summary || "Summary not available."
            }
            badge={`Series No: ${b.attributes?.book_number || "?"}`}
          />
        ))}
      </div>

      {books.length === 0 && (
        <p className="text-slate-400">No books found to display.</p>
      )}
    </div>
  );
}
