// Aperçus des étapes du workshop (slides uniquement). Le résultat final est src/books/BooksManager.jsx.
import { useState } from "react";
import { BOOKS } from "../books/data";
import { button, input } from "../books/ui";
import { BookCard } from "../books/BooksManager";

function SimpleCard({ book }) {
  return (
    <li className="border-2 border-black px-3 py-2">
      <p className="font-bold">{book.title}</p>
      <p>
        {book.author} · {book.available ? "Disponible" : "Emprunté"}
      </p>
    </li>
  );
}

function Workshop({ canAdd, canEdit }) {
  const [books, setBooks] = useState(BOOKS);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    if (title.trim() === "" || author.trim() === "") return;
    setBooks([...books, { id: Date.now(), title: title.trim(), author: author.trim(), available: true }]);
    setTitle("");
    setAuthor("");
  }

  const availableCount = books.filter((book) => book.available).length;

  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold">
        Ma bibliothèque ({availableCount} / {books.length} disponibles)
      </h2>
      {canAdd && (
        <form onSubmit={handleAdd} className="flex flex-col gap-2">
          <input className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre" />
          <input className={input} value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Auteur" />
          <button type="submit" className={button + " self-start"}>
            Ajouter le livre
          </button>
        </form>
      )}
      <ul className="flex flex-col gap-2">
        {books.map((book) =>
          canEdit ? (
            <BookCard
              key={book.id}
              book={book}
              onToggle={() =>
                setBooks(books.map((b) => (b.id === book.id ? { ...b, available: !b.available } : b)))
              }
              onDelete={() => setBooks(books.filter((b) => b.id !== book.id))}
            />
          ) : (
            <SimpleCard key={book.id} book={book} />
          )
        )}
      </ul>
    </div>
  );
}

export const WorkshopStep1 = () => <Workshop />;
export const WorkshopStep2 = () => <Workshop canAdd />;
export const WorkshopStep3 = () => <Workshop canAdd canEdit />;
