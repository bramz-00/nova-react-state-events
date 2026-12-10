import { useState } from "react";
import { initialBooks } from "./data/books";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookForm from "./components/BookForm";
import BookCard from "./components/BookCard";

export default function App() {
  // ---------- Les states ----------
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState("");

  // ---------- Les fonctions ----------
  function handleAdd(title, author) {
    const newBook = { id: Date.now(), title, author, available: true, favorite: false };
    setBooks([...books, newBook]);
  }

  function handleToggle(id) {
    setBooks(books.map((book) => (book.id === id ? { ...book, available: !book.available } : book)));
  }

  function handleFavorite(id) {
    setBooks(books.map((book) => (book.id === id ? { ...book, favorite: !book.favorite } : book)));
  }

  function handleDelete(id) {
    const book = books.find((book) => book.id === id);
    if (!window.confirm(`Supprimer « ${book.title} » ?`)) return;

    setBooks(books.filter((book) => book.id !== id));
  }

  // ---------- Les valeurs calculées ----------
  const visibleBooks = books.filter((book) => book.title.toLowerCase().includes(search.toLowerCase()));
  const availableCount = books.filter((book) => book.available).length;
  const favoriteCount = books.filter((book) => book.favorite).length;

  // ---------- L'affichage ----------
  return (
    <main className="page">
      <Header total={books.length} available={availableCount} favorites={favoriteCount} />

      <div className="layout">
        <aside className="flex flex-col gap-6">
          <SearchBar search={search} onSearch={setSearch} />
          <BookForm onAdd={handleAdd} />
        </aside>

        <section className="flex flex-col gap-6">
          <ul className="grid gap-6 empty:hidden sm:grid-cols-2 xl:grid-cols-3">
            {visibleBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onToggle={handleToggle}
                onFavorite={handleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </ul>

          {visibleBooks.length === 0 && <p className="empty">Aucun livre trouvé.</p>}
        </section>
      </div>
    </main>
  );
}
