import { Heart, Trash2 } from "lucide-react";

// Props : book, onToggle, onFavorite, onDelete
export default function BookCard({ book, onToggle, onFavorite, onDelete }) {
  return (
    <li className="card">
      {/* ---------- Bandeau : favori et statut ---------- */}
      <div className={book.available ? "card-top bg-[#d9ff3f]" : "card-top bg-[#ff6b4a] text-white"}>
        <button onClick={() => onFavorite(book.id)} className="cursor-pointer">
          <Heart fill={book.favorite ? "currentColor" : "none"} />
        </button>
        <span>{book.available ? "Disponible" : "Emprunté"}</span>
      </div>

      {/* ---------- Titre et auteur ---------- */}
      <div className="flex-1 px-5 py-4">
        <p className="text-xl font-extrabold">{book.title}</p>
        <p className="text-gray-600">{book.author}</p>
      </div>

      {/* ---------- Boutons ---------- */}
      <div className="grid grid-cols-2 border-t-[3px] border-[#0b1554]">
        <button onClick={() => onToggle(book.id)} className="btn-card border-r-[3px] border-[#0b1554]">
          {book.available ? "Emprunter" : "Rendre"}
        </button>
        <button onClick={() => onDelete(book.id)} className="btn-card">
          <Trash2 size={18} /> Supprimer
        </button>
      </div>
    </li>
  );
}
