const BOOKS = [
  { id: 1, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", available: true },
  { id: 2, title: "L'Étranger", author: "Albert Camus", available: true },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", available: false },
];

export default function App() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 text-[#0b1554]">
      <header className="border-[3px] border-[#0b1554] bg-[#2340e6] px-8 py-7 text-white">
        <p className="font-mono text-xs uppercase tracking-[2px] text-[#d9ff3f]">NOVA 2.0 · Workshop</p>
        <h1 className="mt-1.5 text-4xl font-extrabold">Ma bibliothèque</h1>
        <p className="mt-3 inline-block bg-[#d9ff3f] px-3 py-1 font-bold text-[#0b1554]">2 / 3 disponibles</p>
      </header>

      <form className="mt-6 grid grid-cols-[1fr_1fr_auto] gap-3">
        <input className="w-full border-[3px] border-[#0b1554] px-3.5 py-3 outline-none focus:border-[#2340e6]" placeholder="Titre" />
        <input className="w-full border-[3px] border-[#0b1554] px-3.5 py-3 outline-none focus:border-[#2340e6]" placeholder="Auteur" />
        <button type="submit" className="cursor-pointer border-[3px] border-[#0b1554] bg-[#2340e6] px-4 py-2.5 font-bold text-white hover:bg-[#0b1554]">
          Ajouter le livre
        </button>
      </form>

      <input className="mt-3 w-full border-[3px] border-[#0b1554] px-3.5 py-3 outline-none focus:border-[#2340e6]" placeholder="Rechercher un titre" />

      <ul className="mt-6 flex flex-col gap-3">
        <li className="flex items-center justify-between gap-4 border-[3px] border-[#0b1554] bg-white px-5 py-4 shadow-[6px_6px_0_#2340e6]">
          <div>
            <p className="text-xl font-extrabold">Le Petit Prince</p>
            <p className="mt-1 text-gray-600">
              Antoine de Saint-Exupéry
              <span className="ml-2 bg-[#d9ff3f] px-2 py-0.5 text-xs font-bold text-[#0b1554]">Disponible</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button className="cursor-pointer border-[3px] border-[#0b1554] px-4 py-2.5 font-bold hover:bg-[#0b1554] hover:text-white">Emprunter</button>
            <button className="cursor-pointer border-[3px] border-[#0b1554] px-4 py-2.5 font-bold hover:border-[#ff6b4a] hover:bg-[#ff6b4a] hover:text-white">Supprimer</button>
          </div>
        </li>

        <li className="flex items-center justify-between gap-4 border-[3px] border-[#0b1554] bg-white px-5 py-4 shadow-[6px_6px_0_#ff6b4a]">
          <div>
            <p className="text-xl font-extrabold">Clean Code</p>
            <p className="mt-1 text-gray-600">
              Robert C. Martin
              <span className="ml-2 bg-[#ff6b4a] px-2 py-0.5 text-xs font-bold text-white">Emprunté</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button className="cursor-pointer border-[3px] border-[#0b1554] px-4 py-2.5 font-bold hover:bg-[#0b1554] hover:text-white">Rendre</button>
            <button className="cursor-pointer border-[3px] border-[#0b1554] px-4 py-2.5 font-bold hover:border-[#ff6b4a] hover:bg-[#ff6b4a] hover:text-white">Supprimer</button>
          </div>
        </li>
      </ul>

      <p className="mt-6 border-[3px] border-dashed border-[#0b1554] p-5 text-center">Aucun livre trouvé.</p>
    </main>
  );
}
