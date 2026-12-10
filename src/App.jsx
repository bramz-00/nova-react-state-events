import { BookOpen, BookMarked, CheckCircle2, Heart, Library, Plus, Search, Trash2, Undo2, X } from "lucide-react";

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
const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 border-[3px] border-[#0b1554] bg-[#2340e6] px-4 py-2.5 font-bold text-white hover:bg-[#0b1554]";
const card = "flex flex-col border-[3px] border-[#0b1554] bg-white";
const cardTop = "flex items-center justify-between px-5 py-3 font-mono text-xs font-bold uppercase tracking-[2px]";
const cardButton = "flex cursor-pointer items-center justify-center gap-2 px-4 py-2.5 font-bold hover:bg-[#0b1554] hover:text-white";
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

export default function App() {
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
          <Stat Icon={Library} label="Livres" value={0} className="bg-white" />
          <Stat Icon={CheckCircle2} label="Disponibles" value={0} className="bg-[#d9ff3f]" />
          <Stat Icon={BookMarked} label="Empruntés" value={0} className="bg-[#ff6b4a] text-white" />
          <Stat Icon={Heart} label="Favoris" value={0} className="bg-[#0b1554] text-[#d9ff3f]" />
        </div>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[340px_1fr]">
        <aside className="flex flex-col gap-6 lg:sticky lg:top-8">
          <section className={block}>
            <h2 className={blockTitle}>
              <Search size={18} strokeWidth={2.6} /> Rechercher
            </h2>
          </section>

          <section className={block}>
            <h2 className={blockTitle}>
              <Plus size={18} strokeWidth={2.6} /> Ajouter un livre
            </h2>
          </section>
        </aside>

        <section>
          <h2 className={blockTitle}>
            <BookOpen size={18} strokeWidth={2.6} /> Catalogue
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"></ul>
        </section>
      </div>
    </main>
  );
}
