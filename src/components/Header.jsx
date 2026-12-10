import { CheckCircle2, Heart, Library } from "lucide-react";

// Props : total, available, favorites
export default function Header({ total, available, favorites }) {
  return (
    <header className="header">
      <h1 className="flex items-center gap-3 text-4xl font-extrabold">
        <Library size={40} className="text-[#d9ff3f]" /> Ma bibliothèque
      </h1>

      <div className="flex gap-3">
        <p className="stat bg-white">
          <Library /> {total} livres
        </p>
        <p className="stat bg-[#d9ff3f]">
          <CheckCircle2 /> {available} disponibles
        </p>
        <p className="stat bg-[#ff6b4a] text-white">
          <Heart /> {favorites} favoris
        </p>
      </div>
    </header>
  );
}
