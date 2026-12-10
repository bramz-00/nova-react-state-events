import { useState } from "react";
import { BookMarked, CheckCircle2, Heart, Library, Plus, Search, Trash2, Undo2, X } from "lucide-react";

const BOOKS = [
  { id: 1, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", available: true, favorite: true },
  { id: 2, title: "L'Étranger", author: "Albert Camus", available: true, favorite: false },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", available: false, favorite: false },
  { id: 4, title: "Le Fils du pauvre", author: "Mouloud Feraoun", available: true, favorite: true },
  { id: 5, title: "Nedjma", author: "Kateb Yacine", available: false, favorite: false },
  { id: 6, title: "L'Alchimiste", author: "Paulo Coelho", available: true, favorite: false },
  { id: 7, title: "Sapiens", author: "Yuval Noah Harari", available: true, favorite: false },
  { id: 8, title: "The Pragmatic Programmer", author: "Andrew Hunt et David Thomas", available: false, favorite: false },
  { id: 9, title: "Atomic Habits", author: "James Clear", available: true, favorite: true },
  { id: 10, title: "Les Misérables", author: "Victor Hugo", available: true, favorite: false },
];

const input =
  "w-full border-[3px] border-[#0b1554] bg-white px-3.5 py-3 outline-none focus:border-[#2340e6] focus:shadow-[4px_4px_0_#d9ff3f]";
const button =
  "flex cursor-pointer items-center justify-center gap-2 border-[3px] border-[#0b1554] px-4 py-2.5 font-bold";
const cardButton = "flex cursor-pointer items-center justify-center gap-2 px-4 py-2.5 font-bold";
const block = "border-[3px] border-[#0b1554] bg-white p-6";
const blockTitle = "mb-4 flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[2px]";

function Stat({ Icon, label, value, className }) {
  return (
    <div className={`flex items-center gap-4 border-[3px] border-[#0b1554] px-5 py-4 ${className}`}>
      <Icon size={32} strokeWidth={2.2} />
      <div>
        <p className="text-3xl font-extrabold leading-none">{value}</p>
        <p className="mt-1 font-mono text-xs uppercase tracking-[2px]">{label}</p>
      </div>
    </div>
  );
}

function BookCard({ book, onToggle, onFavorite, onDelete }) {
  return (
    <li
      className={`flex flex-col border-[3px] border-[#0b1554] bg-white ${
        book.available ? "shadow-[6px_6px_0_#2340e6]" : "shadow-[6px_6px_0_#ff6b4a]"
      }`}
    >
      <div className={`flex items-center justify-between px-5 py-3 ${book.available ? "bg-[#d9ff3f]" : "bg-[#ff6b4a] text-white"}`}>
        <button
          onClick={() => onFavorite(book.id)}
          className="cursor-pointer transition-transform hover:scale-125"
          aria-label={book.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart size={24} strokeWidth={2.4} fill={book.favorite ? "currentColor" : "none"} />
        </button>
        <span className="font-mono text-xs font-bold uppercase tracking-[2px]">
          {book.available ? "Disponible" : "Emprunté"}
        </span>
      </div>
      <div className="flex-1 px-5 py-4">
        <p className="text-xl font-extrabold leading-tight">{book.title}</p>
        <p className="mt-1 text-gray-600">{book.author}</p>
      </div>
      <div className="grid grid-cols-2 border-t-[3px] border-[#0b1554]">
        <button
          onClick={() => onToggle(book.id)}
          className={`${cardButton} border-r-[3px] border-[#0b1554] hover:bg-[#0b1554] hover:text-white`}
        >
          {book.available ? <BookMarked size={18} /> : <Undo2 size={18} />}
          {book.available ? "Emprunter" : "Rendre"}
        </button>
        <button onClick={() => onDelete(book.id)} className={`${cardButton} hover:bg-[#ff6b4a] hover:text-white`}>
          <Trash2 size={18} />
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default function Solution() {
  const [books, setBooks] = useState(BOOKS);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  function handleAdd(event) {
    event.preventDefault();
    if (title.trim() === "" || author.trim() === "") return;

    const newBook = { id: Date.now(), title: title.trim(), author: author.trim(), available: true, favorite: false };
    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
    setIsFormOpen(false);
  }

  function handleToggle(id) {
    setBooks(books.map((book) => (book.id === id ? { ...book, available: !book.available } : book)));
  }

  function handleFavorite(id) {
    setBooks(books.map((book) => (book.id === id ? { ...book, favorite: !book.favorite } : book)));
  }

  function handleDelete(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  const visibleBooks = books.filter((book) => book.title.toLowerCase().includes(search.toLowerCase()));
  const availableCount = books.filter((book) => book.available).length;
  const favoriteCount = books.filter((book) => book.favorite).length;

  return (
    <main className="min-h-screen bg-[#eef0ff] px-6 py-8 text-[#0b1554] lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-6 border-[3px] border-[#0b1554] bg-[#2340e6] px-8 py-7 text-white">
        <div>
          <p className="font-mono text-xs uppercase tracking-[2px] text-[#d9ff3f]">NOVA 2.0 · Workshop</p>
          <h1 className="mt-1.5 flex items-center gap-3 text-4xl font-extrabold">
            <Library size={40} strokeWidth={2.4} className="text-[#d9ff3f]" />
            Ma bibliothèque
          </h1>
        </div>
        <div className="flex flex-wrap gap-3 text-[#0b1554]">
          <Stat Icon={Library} label="Livres" value={books.length} className="bg-white" />
          <Stat Icon={CheckCircle2} label="Disponibles" value={availableCount} className="bg-[#d9ff3f]" />
          <Stat Icon={BookMarked} label="Empruntés" value={books.length - availableCount} className="bg-[#ff6b4a] text-white" />
          <Stat Icon={Heart} label="Favoris" value={favoriteCount} className="bg-[#0b1554] text-[#d9ff3f]" />
        </div>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[340px_1fr]">
        <aside className="flex flex-col gap-6 lg:sticky lg:top-8">
          <section className={block}>
            <h2 className={blockTitle}>
              <Search size={18} strokeWidth={2.6} /> Rechercher
            </h2>
            <div className="relative">
              <Search size={20} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#2340e6]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className={`${input} pr-10 pl-11`}
                placeholder="Rechercher un titre"
              />
              {search !== "" && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer hover:text-[#ff6b4a]"
                  aria-label="Effacer la recherche"
                >
                  <X size={20} />
                </button>
              )}
            </div>
            <p className="mt-3 text-sm text-gray-600">
              {visibleBooks.length} résultat{visibleBooks.length > 1 ? "s" : ""}
            </p>
          </section>

          <section className={block}>
            <h2 className={blockTitle}>
              <Plus size={18} strokeWidth={2.6} /> Ajouter un livre
            </h2>
            {isFormOpen ? (
              <form onSubmit={handleAdd} className="flex flex-col gap-3">
                <input
                  autoFocus
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className={input}
                  placeholder="Titre"
                />
                <input value={author} onChange={(event) => setAuthor(event.target.value)} className={input} placeholder="Auteur" />
                <button type="submit" className={`${button} bg-[#2340e6] text-white hover:bg-[#0b1554]`}>
                  <Plus size={18} strokeWidth={2.6} />
                  Ajouter le livre
                </button>
                <button type="button" onClick={() => setIsFormOpen(false)} className={`${button} hover:bg-[#0b1554] hover:text-white`}>
                  <X size={18} strokeWidth={2.6} />
                  Annuler
                </button>
              </form>
            ) : (
              <button onClick={() => setIsFormOpen(true)} className={`${button} w-full bg-[#2340e6] text-white hover:bg-[#0b1554]`}>
                <Plus size={18} strokeWidth={2.6} />
                Nouveau livre
              </button>
            )}
          </section>
        </aside>

        <section>
          <h2 className={blockTitle}>
            <Library size={18} strokeWidth={2.6} /> Catalogue
          </h2>
          {visibleBooks.length === 0 ? (
            <p className="flex items-center justify-center gap-3 border-[3px] border-dashed border-[#0b1554] bg-white p-10 text-lg">
              <Search size={22} /> Aucun livre trouvé.
            </p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
          )}
        </section>
      </div>
    </main>
  );
}
