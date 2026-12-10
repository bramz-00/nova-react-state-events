import { useState } from "react";
import { BOOKS } from "./data";
import { button, input, link } from "./ui";

export function BookCard({ book, onToggle, onDelete }) {
  return (
    <li className="flex justify-between items-center gap-3 border-2 border-black px-3 py-2">
      <div>
        <p className="font-bold">{book.title}</p>
        <p>
          {book.author} · {book.available ? "Disponible" : "Emprunté"}
        </p>
      </div>
      <div className="flex gap-3">
        <button onClick={onToggle} className={link}>
          {book.available ? "Emprunter" : "Rendre"}
        </button>
        <button onClick={onDelete} className={link}>
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default function BooksManager() {
  const [books, setBooks] = useState(BOOKS);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    if (title.trim() === "" || author.trim() === "") return;

    setBooks([
      ...books,
      { id: Date.now(), title: title.trim(), author: author.trim(), available: true },
    ]);
    setTitle("");
    setAuthor("");
  }

  function handleDelete(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  function handleToggle(id) {
    setBooks(
      books.map((book) => (book.id === id ? { ...book, available: !book.available } : book)),
    );
  }

  const visibleBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );
  const availableCount = books.filter((book) => book.available).length;

  return (
    <div className="flex flex-col gap-4 w-full max-w-xl">
      <h2 className="text-2xl font-bold">
        Ma bibliothèque ({availableCount} / {books.length} disponibles)
      </h2>

      <form onSubmit={handleAdd} className="flex flex-col gap-2">
        <input
          className={input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Titre"
        />
        <input
          className={input}
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="Auteur"
        />
        <button type="submit" className={button + " self-start"}>
          Ajouter le livre
        </button>
      </form>

      <input
        className={input}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher un titre"
      />

      {visibleBooks.length === 0 && <p>Aucun livre trouvé.</p>}

      <ul className="flex flex-col gap-2">
        {visibleBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggle={() => handleToggle(book.id)}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </ul>
    </div>
  );
}
