// Étape 6 : le panier. Le state devient un tableau de livres ; on affiche les livres choisis et le total.
import { useState } from "react";
import { books, CATEGORIES } from "./books";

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
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");

  function addToCart(book) {
    setCart([...cart, book]);
  }

  const visibleBooks = books.filter((book) => {
    const matchSearch = book.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "Tous" || book.category === category;
    return matchSearch && matchCategory;
  });

  const total = cart.reduce((sum, book) => sum + book.price, 0);

  return (
    <div>
      <nav className="mb-6 flex items-center justify-between">
        <span className="text-xl font-bold">NOVA Books</span>
        <span className="font-semibold">Panier ({cart.length})</span>
      </nav>

      <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <h3 className="mb-2 font-bold">Mon panier</h3>
        <ul className="text-sm">
          {cart.map((book, index) => (
            <li key={index}>
              {book.title} : {book.price} DA
            </li>
          ))}
        </ul>
        <p className="mt-2 font-bold">Total : {total} DA</p>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Rechercher un livre..."
        className="input mb-4 w-full"
      />

      <div className="mb-4 flex gap-2">
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={cat === category ? "btn" : "btn-ghost"}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}
