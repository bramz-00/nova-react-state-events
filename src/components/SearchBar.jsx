import { Search } from "lucide-react";

// Props : search (le texte), onSearch (la fonction qui change le texte)
export default function SearchBar({ search, onSearch }) {
  return (
    <section className="panel">
      <h2 className="panel-title">
        <Search size={18} /> Rechercher
      </h2>
      <input
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        className="input"
        placeholder="Rechercher un titre"
      />
    </section>
  );
}
