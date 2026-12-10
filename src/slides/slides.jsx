// Le contenu de la présentation. Une slide = { steps, render(step) }.
import { Slide, Code, codeSlide, textSlide } from "./kit";
import { SNIPPETS } from "../books/snippets";
import { LikeButton, QuantityPicker, BookList } from "../books/RealLife";
import {
  NormalStock,
  Stock,
  RenderDemo,
  BorrowButton,
  TitleInput,
  SearchBox,
  AvailabilityList,
} from "../books/Concepts";
import BooksManager from "../books/BooksManager";
import { WorkshopStep1, WorkshopStep2, WorkshopStep3 } from "./WorkshopSteps";
import {
  BookOpen,
  Brain,
  Database,
  Hammer,
  Hand,
  Heart,
  Keyboard,
  Layers,
  List,
  Monitor,
  MousePointerClick,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";

function divider({ num, tag, title, subtitle, Icon }) {
  return {
    ...textSlide(() => (
      <Slide>
        <span className="pill">{tag}</span>
        <h1 className="cover divider">{title}</h1>
        <p className="subtitle">{subtitle}</p>
        <div className="divider-art">
          {num && <span className="big-num">{num}</span>}
          <span className="big-icon">
            <Icon size={150} strokeWidth={1.6} />
          </span>
        </div>
      </Slide>
    )),
    tag,
  };
}

// Un exemple de la vraie vie : le vrai composant à gauche, ce qui se passe à droite. Pas de code.
function storySlide({ title, kicker, Preview, rows }) {
  return textSlide(() => (
    <Slide title={title}>
      <div className="story">
        <div className="phone">
          <p className="phone-bar">{kicker}</p>
          <div className="phone-screen">
            <Preview />
          </div>
        </div>
        <ul className="story-rows">
          {rows.map(([Icon, label, text], i) => (
            <li key={label} className={i === rows.length - 1 ? "is-last" : ""}>
              <span className="row-icon">
                <Icon size={34} strokeWidth={2} />
              </span>
              <span>
                <small>{label}</small>
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Slide>
  ));
}

export const SLIDES = [
  textSlide(() => (
    <Slide>
      <span className="pill">NOVA 2.0 · WORKSHOP</span>
      <h1 className="cover">
        React : <span className="lime">state</span>
        <br />& events
      </h1>
      <p className="subtitle">Books Management System · Zakaria Braham</p>
      <div className="cover-art">
        <span className="bubble b1"><Heart size={90} /></span>
        <span className="bubble b2"><BookOpen size={120} /></span>
        <span className="bubble b3"><MousePointerClick size={80} /></span>
        <span className="bubble b4"><RefreshCw size={70} /></span>
      </div>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Qui suis-je ?">
      <p className="text">
        <b>Zakaria Braham</b>, développeur fullstack.
        <br />
        7 ans de développement, 15 clients, 10 produits en ligne.
      </p>
      <ul className="list">
        <li>
          <b>MentorQCM</b> : une plateforme de QCM. Cliquer sur une réponse est un event, le score est un state.
        </li>
        <li>
          <b>Reglo</b> : un logiciel de facturation. Le total change à chaque ligne ajoutée.
        </li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Le plan de ce soir">
      <div className="plan">
        <div className="plan-card">
          <span className="plan-num">01</span>
          <Sparkles size={56} />
          <h3>Comprendre</h3>
          <p>Liker, incrémenter, lister : ce que vous faites tous les jours</p>
          <small>7 min</small>
        </div>
        <div className="plan-card">
          <span className="plan-num">02</span>
          <Brain size={56} />
          <h3>Les notions</h3>
          <p>state, useState, re-render, events, input, listes</p>
          <small>37 min</small>
        </div>
        <div className="plan-card is-lime">
          <span className="plan-num">03</span>
          <Hammer size={56} />
          <h3>Workshop</h3>
          <p>On code ensemble un Books Management System</p>
          <small>18 min</small>
        </div>
        <div className="plan-card">
          <span className="plan-num">04</span>
          <Rocket size={56} />
          <h3>Et après ?</h3>
          <p>Context, stores et React Query dans les grands projets</p>
          <small>4 min</small>
        </div>
      </div>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Ce qu'on va construire">
      <div className="build">
        <ul className="features">
          <li><span className="row-icon"><Plus size={30} /></span>Ajouter un livre</li>
          <li><span className="row-icon"><BookOpen size={30} /></span>L'emprunter, le rendre</li>
          <li><span className="row-icon"><Trash2 size={30} /></span>Le supprimer</li>
          <li><span className="row-icon"><Search size={30} /></span>Le rechercher</li>
          <li className="is-last">Et un compteur « 2 / 3 disponibles » qui se met à jour tout seul</li>
        </ul>
        <div className="preview build-preview">
          <div className="preview-zoom" style={{ zoom: 1.05 }}>
            <BooksManager />
          </div>
        </div>
      </div>
    </Slide>
  )),

  divider({
    tag: "DANS LA VRAIE VIE",
    title: "Vous le faites 100 fois par jour",
    subtitle: "Trois gestes, trois exemples avec nos livres.",
    Icon: Hand,
  }),

  storySlide({
    title: "Réagir à une publication",
    kicker: "Instagram · Facebook · LinkedIn",
    Preview: LikeButton,
    rows: [
      [MousePointerClick, "ACTION", "Vous touchez le cœur"],
      [Zap, "EVENT", "React reçoit le clic"],
      [Database, "STATE", "« j'ai aimé » et le nombre de likes"],
      [Monitor, "ÉCRAN", "Le cœur se remplit, 41 devient 42"],
    ],
  }),

  storySlide({
    title: "Incrémenter une quantité",
    kicker: "Jumia · Amazon · une librairie en ligne",
    Preview: QuantityPicker,
    rows: [
      [MousePointerClick, "ACTION", "Vous cliquez sur +"],
      [Zap, "EVENT", "React reçoit le clic"],
      [Database, "STATE", "la quantité : 1, puis 2, puis 3"],
      [Monitor, "ÉCRAN", "Le nombre et le total en DA changent"],
    ],
  }),

  storySlide({
    title: "Lister des éléments",
    kicker: "Netflix · un catalogue · une bibliothèque",
    Preview: BookList,
    rows: [
      [List, "DONNÉES", "Un tableau de livres, écrit une seule fois"],
      [Layers, "REACT", "Chaque livre devient une ligne"],
      [Monitor, "ÉCRAN", "On ajoute un livre au tableau, une ligne apparaît"],
    ],
  }),

  textSlide(() => (
    <Slide title="Le point commun">
      <div className="flow">
        <span>Action<small>clic, saisie</small></span>
        <b>→</b>
        <span>Event<small>onClick, onChange</small></span>
        <b>→</b>
        <span>State<small>setLikes(42)</small></span>
        <b>→</b>
        <span>Écran à jour<small>42 likes</small></span>
      </div>
      <p className="text">
        Ce soir, on apprend ces trois mots : <b>event</b>, <b>state</b>, <b>re-render</b>. Puis on construit notre{" "}
        <b>Books Management System</b>.
      </p>
    </Slide>
  )),

  divider({ num: "01", tag: "PARTIE 1 · STATE", title: "Le state", subtitle: "C'est quoi, et pourquoi on en a besoin.", Icon: Brain }),

  textSlide(() => (
    <Slide title="Le state : définition">
      <p className="def">
        <small>DÉFINITION</small>
        Le <b className="lime">state</b> (l'état), ce sont les données d'un composant qui <b>changent</b> pendant
        que l'utilisateur utilise la page. Quand le state change, React met l'écran à jour.
      </p>
      <ul className="list tight">
        <li><b>Dans notre bibliothèque</b> : le stock d'un livre, le texte de la recherche, la liste des livres</li>
        <li><b>Pas besoin de state</b> : ce qui ne change jamais, comme le titre « Ma bibliothèque »</li>
        <li><b>Question à se poser</b> : « est-ce que cette donnée change quand l'utilisateur agit ? »</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Le state : la mémoire d'un composant">
      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th>VARIABLE NORMALE</th>
            <th>STATE</th>
            <th>PROPS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Exemple</td>
            <td><b>let stock = 5</b></td>
            <td><b>useState(5)</b></td>
            <td><b>{"<BookCard book={book} />"}</b></td>
          </tr>
          <tr>
            <td>Garde sa valeur ?</td>
            <td>Non, repart à zéro</td>
            <td className="lime">Oui</td>
            <td>Vient du parent</td>
          </tr>
          <tr>
            <td>Met l'écran à jour ?</td>
            <td>Non</td>
            <td className="lime">Oui</td>
            <td>Lecture seule</td>
          </tr>
        </tbody>
      </table>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.NormalStock, Preview: NormalStock }),

  divider({ num: "02", tag: "PARTIE 2 · USESTATE", title: "useState", subtitle: "Déclarer un state et le changer.", Icon: Database }),

  textSlide(() => (
    <Slide title="useState : définition">
      <p className="def">
        <small>DÉFINITION</small>
        <b className="lime">useState</b> est un <b>Hook</b> : une fonction de React qui donne une{" "}
        <b>mémoire</b> à un composant. Elle crée un state et la fonction pour le changer.
      </p>
      <ul className="list tight">
        <li><b>Hook</b> : une fonction spéciale de React, son nom commence par <b>use</b> (useState, useEffect…)</li>
        <li><b>Où ?</b> Tout en haut du composant. Jamais dans un if, une boucle ou une autre fonction</li>
        <li><b>Combien ?</b> Autant que nécessaire : un useState par donnée qui change</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="useState, morceau par morceau">
      <Code>{`import { useState } from "react";

const [stock, setStock] = useState(5);`}</Code>
      <ul className="list">
        <li><b>stock</b> : la valeur actuelle (current value)</li>
        <li><b>setStock</b> : la fonction pour la changer (setter)</li>
        <li><b>useState(5)</b> : 5 est la valeur de départ (initial value)</li>
        <li><b>[ , ]</b> : useState renvoie un tableau de 2 éléments (destructuring)</li>
      </ul>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.Stock, Preview: Stock }),

  textSlide(() => (
    <Slide title="Changer un state : les règles">
      <Code>{`stock = 4;                       // faux : React n'est pas prévenu
setStock(4);                     // juste : on passe par le setter

books.push(newBook);             // faux : on modifie l'ancien tableau
setBooks([...books, newBook]);   // juste : on donne un NOUVEAU tableau`}</Code>
      <ul className="list tight">
        <li><b>1.</b> On change un state <b>uniquement</b> avec son setter</li>
        <li><b>2.</b> Le setter <b>remplace</b> la valeur : pour un tableau ou un objet, on en crée un nouveau</li>
        <li><b>3.</b> La nouvelle valeur est visible au <b>prochain render</b>, pas sur la ligne suivante</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Un state pour chaque type">
      <Code>{`const [stock, setStock] = useState(5);                 // number
const [search, setSearch] = useState("");              // string
const [isBorrowed, setIsBorrowed] = useState(false);   // boolean
const [books, setBooks] = useState([]);                // array
const [book, setBook] = useState({ title: "", author: "" }); // object`}</Code>
      <p className="text">
        <b>Règle d'or</b> : on ne modifie jamais le state directement. On passe toujours par le <b>setter</b>.
      </p>
    </Slide>
  )),

  divider({ num: "03", tag: "PARTIE 3 · RE-RENDER", title: "Le re-render", subtitle: "Ce qui se passe quand le state change.", Icon: RefreshCw }),

  textSlide(() => (
    <Slide title="Render et re-render : définitions">
      <p className="def">
        <small>DÉFINITION</small>
        <b className="lime">Render</b> : React exécute la fonction du composant et affiche le JSX qu'elle renvoie.
        <br />
        <b className="lime">Re-render</b> : React recommence, parce qu'un state ou une prop a changé.
      </p>
      <ul className="list tight">
        <li><b>Déclenche un re-render</b> : appeler un setter avec une nouvelle valeur</li>
        <li><b>Ne déclenche rien</b> : changer une variable normale, faire un console.log</li>
        <li><b>Plusieurs setters dans le même event</b> : React les regroupe en un seul re-render (batching)</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Quand on appelle le setter">
      <div className="flow">
        <span>Clic<small>Vendre 1</small></span>
        <b>→</b>
        <span>Event handler<small>handleSell()</small></span>
        <b>→</b>
        <span>State update<small>setStock(4)</small></span>
        <b>→</b>
        <span>Re-render<small>Stock() relancé</small></span>
        <b>→</b>
        <span>Écran à jour<small>Stock : 4</small></span>
      </div>
      <p className="text">
        Re-render : React <b>relance toute la fonction</b> du composant avec la nouvelle valeur, puis change
        seulement ce qui a changé à l'écran. <b>On change la donnée, l'écran suit.</b>
      </p>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.RenderDemo, Preview: RenderDemo }),

  divider({ num: "04", tag: "PARTIE 4 · EVENTS", title: "Events", subtitle: "Réagir à un clic, à une saisie.", Icon: Zap }),

  textSlide(() => (
    <Slide title="Un event, c'est quoi ?">
      <p className="def">
        <small>DÉFINITION</small>
        Un <b className="lime">event</b> (événement) est une action de l'utilisateur : un clic, une touche du
        clavier, une saisie, l'envoi d'un formulaire. React nous laisse <b>réagir</b> à cette action.
      </p>
      <ul className="list tight">
        <li><b>Event handler</b> : la fonction qui réagit. Par convention, son nom commence par <b>handle</b></li>
        <li><b>Event object</b> : l'objet que React donne au handler (<b>event</b>), avec les détails de l'action</li>
        <li><b>event.target</b> : l'élément touché · <b>event.target.value</b> : le texte d'un input</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Les types d'events">
      <table className="table dense">
        <thead>
          <tr>
            <th>TYPE</th>
            <th>EVENT</th>
            <th>QUAND ?</th>
            <th>DANS LA BIBLIOTHÈQUE</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Souris</td><td><b className="lime">onClick</b></td><td>un clic</td><td>Emprunter un livre</td></tr>
          <tr><td>Souris</td><td><b className="lime">onDoubleClick</b></td><td>un double clic</td><td>Ouvrir la fiche d'un livre</td></tr>
          <tr><td>Souris</td><td><b className="lime">onMouseEnter</b></td><td>la souris arrive dessus</td><td>Afficher le résumé</td></tr>
          <tr><td>Clavier</td><td><b className="lime">onKeyDown</b></td><td>une touche appuyée</td><td>Entrée pour chercher</td></tr>
          <tr><td>Formulaire</td><td><b className="lime">onChange</b></td><td>la valeur change</td><td>Taper un titre</td></tr>
          <tr><td>Formulaire</td><td><b className="lime">onSubmit</b></td><td>le formulaire est envoyé</td><td>Ajouter un livre</td></tr>
          <tr><td>Formulaire</td><td><b className="lime">onFocus / onBlur</b></td><td>on entre / sort d'un champ</td><td>Message d'aide</td></tr>
        </tbody>
      </table>
      <p className="text">Toujours <b>on</b> + le nom de l'event en camelCase : onClick, pas onclick.</p>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.BorrowButton, Preview: BorrowButton }),

  codeSlide({ ...SNIPPETS.TitleInput, Preview: TitleInput }),

  textSlide(() => (
    <Slide title="Donner la fonction, pas l'appeler">
      <Code>{`<button onClick={handleClick}>     // juste : React l'appellera au clic
<button onClick={handleClick()}>   // faux : appelée tout de suite, au render

<button onClick={() => handleDelete(book.id)}>
// besoin d'un paramètre ? on l'enveloppe dans une fonction fléchée`}</Code>
      <p className="text">
        On <b>donne</b> la fonction à React. C'est React qui l'appelle, au bon moment.
      </p>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="onSubmit et preventDefault">
      <Code>{`function handleAdd(event) {
  event.preventDefault();   // la page ne se recharge pas
  // ... on ajoute le livre
}

<form onSubmit={handleAdd}>
  <button type="submit">Ajouter le livre</button>
</form>`}</Code>
      <p className="text">
        Par défaut, envoyer un formulaire <b>recharge la page</b> et efface tout le state.{" "}
        <b>event.preventDefault()</b> annule ce comportement.
      </p>
    </Slide>
  )),

  divider({ num: "05", tag: "PARTIE 5 · INPUT", title: "Gérer un input", subtitle: "Le state contrôle l'input : controlled component.", Icon: Keyboard }),

  textSlide(() => (
    <Slide title="Controlled component : définition">
      <p className="def">
        <small>DÉFINITION</small>
        Un <b className="lime">controlled component</b> (input contrôlé) est un input dont la valeur vient du{" "}
        <b>state</b>. Le state est la seule source de vérité.
      </p>
      <div className="flow">
        <span>Je tape « c »<small>clavier</small></span>
        <b>→</b>
        <span>onChange<small>event.target.value</small></span>
        <b>→</b>
        <span>setSearch("c")<small>state</small></span>
        <b>→</b>
        <span>Re-render<small>value={"{search}"}</small></span>
      </div>
      <p className="text">
        <b>value</b> sans <b>onChange</b> : l'input est bloqué, on ne peut plus taper.
      </p>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.SearchBox, Preview: SearchBox }),

  divider({ num: "06", tag: "PARTIE 6 · LISTES", title: "Les listes", subtitle: "Afficher et modifier avec .map().", Icon: List }),

  textSlide(() => (
    <Slide title=".map() et key : définitions">
      <p className="def">
        <small>DÉFINITION</small>
        <b className="lime">.map()</b> parcourt un tableau et renvoie un <b>nouveau tableau</b>, en transformant
        chaque élément. <b className="lime">key</b> est un identifiant unique qui aide React à reconnaître chaque
        élément d'une liste.
      </p>
      <Code>{`[1, 2, 3].map((n) => n * 2);                 // [2, 4, 6]
books.map((book) => <li key={book.id}>{book.title}</li>); // des <li>
books.filter((book) => book.available);      // seulement les disponibles`}</Code>
    </Slide>
  )),

  codeSlide({ ...SNIPPETS.AvailabilityList, Preview: AvailabilityList }),

  divider({ tag: "WORKSHOP", title: "Books Management System", subtitle: "À vous de coder, étape par étape.", Icon: Hammer }),

  codeSlide({ ...SNIPPETS.WorkshopStep1, Preview: WorkshopStep1, zoom: 1.1 }),

  codeSlide({ ...SNIPPETS.WorkshopStep2, Preview: WorkshopStep2, zoom: 1.1 }),

  codeSlide({ ...SNIPPETS.WorkshopStep3, Preview: WorkshopStep3, zoom: 1.1 }),

  codeSlide({ ...SNIPPETS.BooksManager, Preview: BooksManager, zoom: 1.05 }),

  divider({ tag: "POUR ALLER PLUS LOIN", title: "Et dans les grands projets\u00a0?", subtitle: "À titre d'information : ce que vous verrez en entreprise.", Icon: Rocket }),

  textSlide(() => (
    <Slide title="Les limites de useState">
      <div className="flow">
        <span>App<small>const [cart, setCart]</small></span>
        <b>→</b>
        <span>Layout<small>cart en props</small></span>
        <b>→</b>
        <span>Navbar<small>cart en props</small></span>
        <b>→</b>
        <span>CartBadge<small>affiche cart.length</small></span>
      </div>
      <ul className="list tight">
        <li><b>Prop drilling</b> : Layout et Navbar ne se servent pas de cart, ils font juste passer la prop</li>
        <li><b>State partagé</b> : le panier est utilisé dans la navbar, la page livre et la page paiement</li>
        <li><b>Données du serveur</b> : chargement, erreurs, cache, mise à jour… à coder à la main</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Le bon outil selon le besoin">
      <table className="table dense">
        <thead>
          <tr>
            <th>BESOIN</th>
            <th>OUTIL</th>
            <th>DANS LA BIBLIOTHÈQUE</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>State local, un seul composant</td>
            <td><b className="lime">useState</b></td>
            <td>le texte de la recherche, un menu ouvert</td>
          </tr>
          <tr>
            <td>Partager un peu de state (petit projet)</td>
            <td><b className="lime">Context API</b> (createContext, useContext)</td>
            <td>l'utilisateur connecté, le thème clair / sombre</td>
          </tr>
          <tr>
            <td>Beaucoup de state partagé (grand projet)</td>
            <td><b className="lime">Store</b> : Zustand, Redux Toolkit</td>
            <td>le panier, les filtres, utilisés partout</td>
          </tr>
          <tr>
            <td>Données qui viennent d'une API</td>
            <td><b className="lime">TanStack Query</b> (React Query), SWR</td>
            <td>la liste des livres depuis le serveur</td>
          </tr>
        </tbody>
      </table>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Context : pour un projet simple">
      <Code>{`const CartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <Layout />
    </CartContext.Provider>
  );
}

function CartBadge() {
  const { cart } = useContext(CartContext);   // pas de props à faire passer
  return <span>Panier ({cart.length})</span>;
}`}</Code>
      <p className="text">
        Le state reste un <b>useState</b>, mais tous les composants peuvent le lire <b>sans prop drilling</b>.
      </p>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Store et React Query : pour un grand projet">
      <Code>{`// Zustand : un store global pour le panier
const useCartStore = create((set) => ({
  cart: [],
  addBook: (book) => set((state) => ({ cart: [...state.cart, book] })),
}));
const cart = useCartStore((state) => state.cart);

// TanStack Query : les livres qui viennent de l'API
const { data: books, isLoading, error } = useQuery({
  queryKey: ["books"],
  queryFn: () => fetch("/api/books").then((res) => res.json()),
});`}</Code>
      <p className="text">
        React Query gère pour nous le <b>chargement</b>, les <b>erreurs</b> et le <b>cache</b> des données du serveur.
      </p>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Alors, pourquoi apprendre useState ?">
      <ul className="list">
        <li><b>useState ne disparaît pas</b> : même dans les grands projets, il gère tout le state local</li>
        <li><b>Même idée partout</b> : on change la donnée, React fait un re-render</li>
        <li><b>Context, Zustand, Redux, React Query</b> : des outils construits sur ces bases</li>
        <li><b>La règle</b> : commencer avec useState, ajouter un outil seulement quand le besoin arrive</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="À retenir">
      <ul className="list">
        <li>Le <b>state</b> est la mémoire du composant. On le change avec le <b>setter</b>.</li>
        <li>Quand le state change, React fait un <b>re-render</b> : l'écran suit.</li>
        <li>Un <b>event</b> : on donne une fonction à <b>onClick</b>, <b>onChange</b>, <b>onSubmit</b>.</li>
        <li>Un input contrôlé : <b>value</b> + <b>onChange</b>.</li>
        <li>Les listes : <b>.map()</b> pour afficher, <b>[...books]</b>, <b>.map()</b> et <b>.filter()</b> pour modifier.</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Mini-dictionnaire">
      <table className="table dense small">
        <tbody>
          <tr><td><b className="lime">state</b></td><td>les données d'un composant qui changent</td></tr>
          <tr><td><b className="lime">props</b></td><td>les données qu'un parent donne à un enfant (lecture seule)</td></tr>
          <tr><td><b className="lime">Hook</b></td><td>une fonction de React qui commence par use</td></tr>
          <tr><td><b className="lime">useState</b></td><td>le Hook qui crée un state : [valeur, setter]</td></tr>
          <tr><td><b className="lime">setter</b></td><td>la fonction qui change un state (setStock)</td></tr>
          <tr><td><b className="lime">render / re-render</b></td><td>React exécute le composant / le ré-exécute après un changement</td></tr>
          <tr><td><b className="lime">event</b></td><td>une action de l'utilisateur : clic, saisie, envoi</td></tr>
          <tr><td><b className="lime">event handler</b></td><td>la fonction qui réagit à un event (handleClick)</td></tr>
          <tr><td><b className="lime">controlled component</b></td><td>un input dont la valeur vient du state</td></tr>
          <tr><td><b className="lime">.map() / key</b></td><td>transformer un tableau en liste / identifiant unique d'un élément</td></tr>
          <tr><td><b className="lime">spread ...</b></td><td>copier un tableau ou un objet : [...books, newBook]</td></tr>
        </tbody>
      </table>
    </Slide>
  )),

  textSlide(() => (
    <Slide title="Défis du workshop">
      <ul className="list">
        <li><b>1.</b> Un bouton « Tout rendre » qui rend tous les livres disponibles</li>
        <li><b>2.</b> Un champ catégorie (Roman, Science, Technologie) et un filtre</li>
        <li><b>3.</b> Un prix par livre et le total de la bibliothèque</li>
        <li><b>4.</b> Ajoutez ces fonctionnalités à votre projet NOVA Books</li>
      </ul>
    </Slide>
  )),

  textSlide(() => (
    <Slide>
      <h1 className="cover">Questions ?</h1>
      <p className="subtitle">Ensuite : on met NOVA Books sur GitHub.</p>
    </Slide>
  )),
];

let section = "";
for (const slide of SLIDES) {
  if (slide.tag) section = slide.tag;
  else slide.section = section;
}
