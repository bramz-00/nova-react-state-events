import "./workshop.css";

export default function Workshop() {
  return (
    <main className="library">
      <header className="library-header">
        <p className="library-tag">NOVA 2.0 · Workshop</p>
        <h1 className="library-title">Ma bibliothèque</h1>
        <p className="library-count">2 / 3 disponibles</p>
      </header>

      <form className="book-form">
        <input className="field" placeholder="Titre" />
        <input className="field" placeholder="Auteur" />
        <button className="btn btn-primary" type="submit">
          Ajouter le livre
        </button>
      </form>

      <input className="field search" placeholder="Rechercher un titre" />

      <ul className="book-list">
        <li className="book-card">
          <div>
            <p className="book-title">Le Petit Prince</p>
            <p className="book-meta">
              Saint-Exupéry <span className="badge badge-available">Disponible</span>
            </p>
          </div>
          <div className="book-actions">
            <button className="btn">Emprunter</button>
            <button className="btn btn-danger">Supprimer</button>
          </div>
        </li>

        <li className="book-card is-borrowed">
          <div>
            <p className="book-title">Clean Code</p>
            <p className="book-meta">
              Robert C. Martin <span className="badge badge-borrowed">Emprunté</span>
            </p>
          </div>
          <div className="book-actions">
            <button className="btn">Rendre</button>
            <button className="btn btn-danger">Supprimer</button>
          </div>
        </li>
      </ul>

      <p className="empty">Aucun livre trouvé.</p>
    </main>
  );
}
