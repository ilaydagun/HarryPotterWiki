import { Link, useParams } from "react-router-dom";
import { getBookById } from "../services/api";
import useFetch from "../hooks/useFetch";

const BOOK_COVER_MAP_BY_TITLE = {
  "Harry Potter and the Philosopher's Stone":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-1.jpg",
  "Harry Potter and the Chamber of Secrets":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-2.jpg",
  "Harry Potter and the Prisoner of Azkaban":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-3.jpg",
  "Harry Potter and the Goblet of Fire":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-4.jpg",
  "Harry Potter and the Order of the Phoenix":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-5.jpg",
  "Harry Potter and the Half-Blood Prince":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-6.jpg",
  "Harry Potter and the Deathly Hallows":
    "https://www.wizardingworld.com/images/products/books/UK/rectangle-7.jpg",
  "Fantastic Beasts and Where to Find Them": "https://i.imgur.com/2Y5lTzW.jpg",
};

const DEFAULT_COVER_URL =
  "https://www.wizardingworld.com/images/products/books/UK/rectangle-1.jpg";

export default function BookDetail() {
  const { id } = useParams();
  const { data: book, loading, error } = useFetch(getBookById, [id]);

  if (loading) return <div className="p-8 text-2xl">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-400 text-2xl">Error: {error}</div>;
  if (!book) return <div className="p-8 text-2xl">Book not found.</div>;

  const a = book.attributes || {};

  const bookTitle = a.title;

  const coverImageUrl = BOOK_COVER_MAP_BY_TITLE[bookTitle] || DEFAULT_COVER_URL;

  console.log("---------------------------------------");
  console.log("Kitap Başlığı (API'den):", bookTitle);
  console.log("Atanan Görsel URL:", coverImageUrl);
  console.log("---------------------------------------");

  const bookNumber = a.book_number;
  const pages = a.pages;
  const author = a.author;
  const publisher = a.publisher;

  const detailsList = [];
  if (author) detailsList.push(`Author: ${author}`);
  if (publisher) detailsList.push(`Publisher: ${publisher}`);
  if (a.isbn) detailsList.push(`ISBN: ${a.isbn}`);
  if (a.cover) detailsList.push(`Cover Type: ${a.cover}`);

  return (
    <div className="space-y-8 p-4">
      <Link
        className="text-lg underline text-yellow-500 hover:text-yellow-400 transition-colors inline-block"
        to="/books"
      >
        ← Back to All Books
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex justify-center">
          <img
            src={coverImageUrl}
            alt={`Cover of ${a.title || "the book"}`}
            className="w-full max-w-xs md:max-w-sm lg:max-w-none rounded-lg shadow-2xl border-4 border-yellow-700/50 object-cover"
          />
        </div>

        <section className="lg:col-span-2 parchment p-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-yellow-300 mb-4">
            {a.title || a.name || "Unknown"}
          </h1>

          <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
            {a.release_date && (
              <span className="hp-pill bg-slate-700/50">
                Release Date: {a.release_date}
              </span>
            )}
            {bookNumber && (
              <span className="hp-pill">Series Number: {bookNumber}</span>
            )}
            {pages && <span className="hp-pill">Pages: {pages}</span>}
          </div>

          {(a.summary || a.description) && (
            <div className="space-y-4 text-slate-300">
              <h2 className="text-2xl font-semibold border-b border-slate-700 pb-2 text-yellow-100">
                Summary
              </h2>
              {a.summary && <p className="leading-relaxed">{a.summary}</p>}
              {a.description && (
                <p className="leading-relaxed">{a.description}</p>
              )}
            </div>
          )}

          {detailsList.length > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-800 text-slate-400 text-sm space-y-1">
              {detailsList.map((detail, index) => (
                <p key={index}>{detail}</p>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
