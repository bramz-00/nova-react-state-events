// Étape 4 : la recherche. Un state pour le texte tapé, onChange pour le mettre à jour.
import { useState } from "react";
import { books } from "./books";

function BookCard({ book, onAdd }) {
  return (
    <div className="rounded-xl border border-gray-200 p-3">
      <div className="mb-3 h-28 rounded-lg bg-gray-100" />
      <h3 className="font-bold">{book.title}</h3>
      <p className="text-sm text-gray-500">{book.author}</p>
      <p className="my-2 font-semibold">{book.price} DA</p>
      <button onClick={() => onAdd(book)} className="btn w-full">
        Ajouter
      </button>
    </div>
  );
}

export default function Bookstore() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");

  function addToCart() {
    setCartCount(cartCount + 1);
  }

  const visibleBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <nav className="mb-6 flex items-center justify-between">
        <span className="text-xl font-bold">NOVA Books</span>
        <span className="font-semibold">Panier ({cartCount})</span>
      </nav>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Rechercher un livre..."
        className="input mb-4 w-full"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}
