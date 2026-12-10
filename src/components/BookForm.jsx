import { useState } from "react";
import { Plus } from "lucide-react";

// Props : onAdd (la fonction qui ajoute le livre)
export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (title === "" || author === "") {
      alert("Remplissez le titre et l'auteur.");
      return;
    }

    onAdd(title, author);
    setTitle("");
    setAuthor("");
  }

  return (
    <section className="panel">
      <h2 className="panel-title">
        <Plus size={18} /> Ajouter un livre
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input value={title} onChange={(event) => setTitle(event.target.value)} className="input" placeholder="Titre" />
        <input value={author} onChange={(event) => setAuthor(event.target.value)} className="input" placeholder="Auteur" />
        <button type="submit" className="btn btn-primary">
          <Plus size={18} /> Ajouter le livre
        </button>
      </form>
    </section>
  );
}
