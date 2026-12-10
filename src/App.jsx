import { LikeButton, QuantityPicker, BookList } from "./books/RealLife";
import {
  NormalStock,
  Stock,
  RenderDemo,
  BorrowButton,
  TitleInput,
  SearchBox,
  AvailabilityList,
} from "./books/Concepts";
import BooksManager from "./books/BooksManager";
import CodeStepper from "./books/CodeStepper";
import { SNIPPETS } from "./books/snippets";

function Section({ label, title, idea, children }) {
  return (
    <section className="py-8 border-t-2 border-black">
      <p className="font-mono text-sm">{label}</p>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-1 mb-4">{idea}</p>
      <div className="flex flex-col items-start gap-6">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold">React : State & Events</h1>
        <p className="mt-2 mb-6 font-mono">NOVA 2.0 · Workshop · Books Management System</p>
        <nav className="flex gap-3 mb-6">
          <a href="#workshop" className="border-2 border-black px-4 py-2 font-bold hover:bg-black hover:text-white">
            Ouvrir le workshop
          </a>
          <a href="#slides" className="border-2 border-black px-4 py-2 font-bold hover:bg-black hover:text-white">
            Ouvrir les slides
          </a>
        </nav>

        <Section
          label="DANS LA VRAIE VIE"
          title="Réagir à une publication"
          idea="Un clic (event), React retient « j'ai aimé » et le nombre de likes (state)."
        >
          <LikeButton />
          <CodeStepper snippet={SNIPPETS.LikeButton} />
        </Section>

        <Section
          label="DANS LA VRAIE VIE"
          title="Incrémenter une quantité"
          idea="+ et - changent un nombre. Le total se calcule tout seul."
        >
          <QuantityPicker />
          <CodeStepper snippet={SNIPPETS.QuantityPicker} />
        </Section>

        <Section
          label="DANS LA VRAIE VIE"
          title="Lister des éléments"
          idea="Un tableau de livres devient une liste à l'écran avec .map()."
        >
          <BookList />
          <CodeStepper snippet={SNIPPETS.BookList} />
        </Section>

        <Section
          label="PARTIE 1"
          title="Le state : pourquoi ?"
          idea="Une variable normale change dans la console, mais l'écran reste à 5."
        >
          <NormalStock />
          <CodeStepper snippet={SNIPPETS.NormalStock} />
        </Section>

        <Section
          label="PARTIE 2"
          title="useState"
          idea="Avec le state, React se souvient de la valeur et met l'écran à jour."
        >
          <Stock />
          <CodeStepper snippet={SNIPPETS.Stock} />
        </Section>

        <Section
          label="PARTIE 3"
          title="Le re-render"
          idea="Quand un state change, React relance la fonction : le nombre aléatoire change à chaque clic."
        >
          <RenderDemo />
          <CodeStepper snippet={SNIPPETS.RenderDemo} />
        </Section>

        <Section
          label="PARTIE 4"
          title="Events : onClick et onChange"
          idea="On donne une fonction à React. Il l'appelle au clic ou à chaque lettre tapée."
        >
          <BorrowButton />
          <CodeStepper snippet={SNIPPETS.BorrowButton} />
          <TitleInput />
          <CodeStepper snippet={SNIPPETS.TitleInput} />
        </Section>

        <Section
          label="PARTIE 5"
          title="Gérer un input avec le state"
          idea="value + onChange : le state contrôle l'input. Effacer le state vide l'input."
        >
          <SearchBox />
          <CodeStepper snippet={SNIPPETS.SearchBox} />
        </Section>

        <Section
          label="PARTIE 6"
          title="Afficher et modifier une liste"
          idea=".map() pour afficher, .map() aussi pour modifier un seul livre."
        >
          <AvailabilityList />
          <CodeStepper snippet={SNIPPETS.AvailabilityList} />
        </Section>

        <Section
          label="WORKSHOP"
          title="Books Management System"
          idea="Tout ensemble : ajouter, emprunter, supprimer et rechercher des livres."
        >
          <BooksManager />
          <CodeStepper snippet={SNIPPETS.WorkshopStep1} label="Voir le code · 1. Le catalogue" />
          <CodeStepper snippet={SNIPPETS.WorkshopStep2} label="Voir le code · 2. Ajouter un livre" />
          <CodeStepper snippet={SNIPPETS.WorkshopStep3} label="Voir le code · 3. Emprunter et supprimer" />
          <CodeStepper snippet={SNIPPETS.BooksManager} label="Voir le code · 4. Rechercher" />
        </Section>
      </div>
    </main>
  );
}
