// Le code montré dans les slides et sur la page du projet.
// "2|" devant une ligne : elle est ajoutée à l'étape 2. "0-1|" : visible aux étapes 0 et 1, puis remplacée.

export const SNIPPETS = {
  LikeButton: {
    title: "Réagir à une publication",
    notes: [
      "Instagram, Facebook, LinkedIn : on like une publication. Ici, l'arrivée d'un nouveau livre.",
      "Deux states : est-ce que j'ai aimé (boolean), et le nombre de likes (number).",
      "Le clic est un event. Il change les deux states, et l'écran suit. Cliquez !",
    ],
    code: `
1|const [liked, setLiked] = useState(false);
1|const [likes, setLikes] = useState(41);

2|function handleLike() {
2|  setLiked(!liked);
2|  setLikes(liked ? likes - 1 : likes + 1);
2|}

<div>
  <p>Nouveau : Le Petit Prince est arrivé !</p>
2|  <button onClick={handleLike}>
1|    {liked ? "♥ J'aime" : "♡ J'aime"}
2|  </button>
1|  <p>{likes} likes</p>
</div>`,
  },
  QuantityPicker: {
    title: "Incrémenter une quantité",
    notes: [
      "Jumia, Amazon : on choisit combien d'exemplaires on veut. C'est un compteur.",
      "Un state quantity, qui démarre à 1. + et - appellent le setter.",
      "Le total n'est pas un state : il se calcule à partir de quantity. Cliquez sur + !",
    ],
    code: `
0|const [quantity, setQuantity] = useState(1);

<p>Le Petit Prince · 1200 DA</p>

1|<button onClick={() => setQuantity(quantity - 1)}>-</button>
0|<span>{quantity}</span>
1|<button onClick={() => setQuantity(quantity + 1)}>+</button>

2|<p>Total : {quantity * 1200} DA</p>`,
  },
  BookList: {
    title: "Lister des éléments",
    notes: [
      "Netflix, un catalogue, une boutique : une liste qui vient d'un tableau.",
      "On écrit les données une seule fois, dans un tableau d'objets.",
      ".map() transforme chaque livre en <li>. key aide React à reconnaître chaque livre.",
    ],
    code: `
1|const BOOKS = [
1|  { id: 1, title: "Le Petit Prince", author: "Saint-Exupéry" },
1|  { id: 2, title: "L'Étranger", author: "Albert Camus" },
1|  { id: 3, title: "Clean Code", author: "Robert C. Martin" },
1|];

2|<ul>
2|  {BOOKS.map((book) => (
2|    <li key={book.id}>
2|      <b>{book.title}</b> · {book.author}
2|    </li>
2|  ))}
2|</ul>`,
  },
  NormalStock: {
    title: "Pourquoi pas une variable normale ?",
    notes: [
      "Le stock d'un livre avec une variable normale : let stock = 5.",
      "Cliquez sur Vendre 1 : la console affiche 4, 3, 2… mais l'écran reste à 5.",
      "React n'est pas prévenu, donc il ne redessine pas. Il nous faut le state.",
    ],
    code: `
export function NormalStock() {
  let stock = 5;

1|  function handleSell() {
1|    stock = stock - 1;
1|    console.log("stock =", stock);
1|  }

  return (
    <div>
      <p>Stock : <b>{stock}</b></p>
2|      <button onClick={handleSell}>Vendre 1</button>
    </div>
  );
}`,
  },
  Stock: {
    title: "Le stock avec useState",
    notes: [
      "On remplace let par useState. Le stock démarre à 5.",
      "Vendre et réapprovisionner : on ne touche jamais stock directement, on appelle setStock.",
      "&& : si le stock est à 0, on affiche « Rupture de stock ». Vendez tout !",
    ],
    code: `
import { useState } from "react";

export function Stock() {
0|  const [stock, setStock] = useState(5);

1|  function handleSell() {
1|    setStock(stock - 1);
1|  }
1|  function handleRestock() {
1|    setStock(stock + 1);
1|  }

  return (
    <div>
      <p>Stock : <b>{stock}</b></p>
1|      <button onClick={handleSell} disabled={stock === 0}>Vendre 1</button>
1|      <button onClick={handleRestock}>Réapprovisionner</button>
2|      {stock === 0 && <p>Rupture de stock</p>}
    </div>
  );
}`,
  },
  RenderDemo: {
    title: "Voir le re-render",
    notes: [
      "Un nombre tiré au hasard, en dehors de tout state.",
      "On l'affiche. Cliquez sur Vendre 1 : le nombre change à chaque clic. La fonction est relancée.",
      "Le console.log affiche l'ANCIENNE valeur : le setter programme la mise à jour pour le prochain render.",
    ],
    code: `
export function RenderDemo() {
  const [stock, setStock] = useState(5);
0|  const randomNumber = Math.floor(Math.random() * 100);

  function handleSell() {
    setStock(stock - 1);
2|    console.log(stock);
  }

  return (
    <div>
      <p>Stock : <b>{stock}</b></p>
      <button onClick={handleSell}>Vendre 1</button>
1|      <p>Nombre aléatoire : <b>{randomNumber}</b></p>
    </div>
  );
}`,
  },
  BorrowButton: {
    title: "onClick : emprunter un livre",
    notes: [
      "Un state boolean : le livre est-il emprunté ?",
      "L'event handler inverse la valeur avec !isBorrowed.",
      "On donne la fonction à onClick, sans parenthèses : onClick={handleClick}, pas handleClick().",
    ],
    code: `
export function BorrowButton() {
0|  const [isBorrowed, setIsBorrowed] = useState(false);

1|  function handleClick() {
1|    setIsBorrowed(!isBorrowed);
1|  }

  return (
    <div>
0|      <p>Le Petit Prince : <b>{isBorrowed ? "emprunté" : "disponible"}</b></p>
2|      <button onClick={handleClick}>
2|        {isBorrowed ? "Rendre" : "Emprunter"}
2|      </button>
    </div>
  );
}`,
  },
  TitleInput: {
    title: "onChange : ce que l'utilisateur tape",
    notes: [
      "onChange est appelé à chaque lettre tapée.",
      "React donne un event object. event.target, c'est l'input. event.target.value, c'est le texte.",
      "On range le texte dans le state, l'écran l'affiche. Tapez un titre !",
    ],
    code: `
export function TitleInput() {
0|  const [title, setTitle] = useState("");

1|  function handleChange(event) {
1|    setTitle(event.target.value);
1|  }

  return (
    <div>
1|      <input onChange={handleChange} placeholder="Titre du livre" />
2|      <p>Vous tapez : <b>{title}</b></p>
    </div>
  );
}`,
  },
  SearchBox: {
    title: "value + onChange",
    notes: [
      "Une barre de recherche. Le texte est dans le state search.",
      "value={search} : l'input affiche toujours le state. onChange : chaque lettre met à jour le state.",
      "La preuve : Effacer vide le state, et l'input se vide tout seul. Tapez, puis effacez !",
    ],
    code: `
export function SearchBox() {
0|  const [search, setSearch] = useState("");

  return (
    <div>
      <input
1|        value={search}
1|        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher un livre"
      />
0|      <p>Vous cherchez : <b>{search}</b></p>
2|      <button onClick={() => setSearch("")}>Effacer</button>
    </div>
  );
}`,
  },
  AvailabilityList: {
    title: ".map() pour afficher et pour modifier",
    notes: [
      "Les livres sont maintenant dans un state (array).",
      "Afficher : .map() transforme chaque livre en <li>, avec une key unique.",
      "Modifier : .map() crée un NOUVEAU tableau. Le livre cliqué est copié avec ...book et available inversé.",
      "Jamais de books[0].available = false : on remplace, on ne modifie pas. Cliquez sur changer !",
    ],
    code: `
1|const [books, setBooks] = useState(BOOKS);

3|function handleToggle(id) {
3|  setBooks(
3|    books.map((book) =>
3|      book.id === id ? { ...book, available: !book.available } : book
3|    )
3|  );
3|}

2|<ul>
2|  {books.map((book) => (
2|    <li key={book.id}>
2|      {book.title} : <b>{book.available ? "disponible" : "emprunté"}</b>
3|      <button onClick={() => handleToggle(book.id)}>changer</button>
2|    </li>
2|  ))}
2|</ul>`,
  },
  WorkshopStep1: {
    title: "Workshop · 1. Le catalogue",
    notes: [
      "Le state books part de notre tableau BOOKS.",
      "BookCard est un composant enfant : il reçoit un livre en props.",
      "Le compteur se calcule à partir du state : filter garde les livres disponibles.",
    ],
    code: `
1|function BookCard({ book }) {
1|  return (
1|    <li>
1|      <p>{book.title}</p>
1|      <p>{book.author} · {book.available ? "Disponible" : "Emprunté"}</p>
1|    </li>
1|  );
1|}

export default function BooksManager() {
  const [books, setBooks] = useState(BOOKS);
2|  const availableCount = books.filter((book) => book.available).length;

  return (
    <div>
2|      <h2>Ma bibliothèque ({availableCount} / {books.length} disponibles)</h2>
1|      <ul>
1|        {books.map((book) => <BookCard key={book.id} book={book} />)}
1|      </ul>
    </div>
  );
}`,
  },
  WorkshopStep2: {
    title: "Workshop · 2. Ajouter un livre",
    notes: [
      "Deux states pour le formulaire : title et author, contrôlés par value + onChange.",
      "onSubmit : preventDefault empêche la page de se recharger. trim() refuse les champs vides.",
      "[...books, nouveau] : un nouveau tableau, jamais de push. Puis on vide les inputs. Ajoutez un livre !",
    ],
    code: `
0|const [title, setTitle] = useState("");
0|const [author, setAuthor] = useState("");

1|function handleAdd(event) {
1|  event.preventDefault();
1|  if (title.trim() === "" || author.trim() === "") return;
2|  setBooks([
2|    ...books,
2|    { id: Date.now(), title: title.trim(),
2|      author: author.trim(), available: true },
2|  ]);
2|  setTitle("");
2|  setAuthor("");
1|}

1|<form onSubmit={handleAdd}>
0|  <input value={title} onChange={(event) => setTitle(event.target.value)} />
0|  <input value={author} onChange={(event) => setAuthor(event.target.value)} />
1|  <button type="submit">Ajouter le livre</button>
1|</form>`,
  },
  WorkshopStep3: {
    title: "Workshop · 3. Emprunter et supprimer",
    notes: [
      "Emprunter : le même .map() que dans la partie 6.",
      "Supprimer : filter garde tous les livres sauf celui-là.",
      "Le parent donne deux fonctions à BookCard en props. L'enfant les appelle, il ne touche pas au state.",
    ],
    code: `
0|function handleToggle(id) {
0|  setBooks(books.map((book) =>
0|    book.id === id ? { ...book, available: !book.available } : book
0|  ));
0|}
1|function handleDelete(id) {
1|  setBooks(books.filter((book) => book.id !== id));
1|}

2|function BookCard({ book, onToggle, onDelete }) {
2|  ...
2|  <button onClick={onToggle}>{book.available ? "Emprunter" : "Rendre"}</button>
2|  <button onClick={onDelete}>Supprimer</button>
2|}

2|<BookCard
2|  key={book.id}
2|  book={book}
2|  onToggle={() => handleToggle(book.id)}
2|  onDelete={() => handleDelete(book.id)}
2|/>`,
  },
  BooksManager: {
    title: "Workshop · 4. Rechercher",
    notes: [
      "Un state search, branché sur un input contrôlé.",
      "visibleBooks n'est pas un state : il se calcule à chaque render à partir de books et search.",
      "On affiche visibleBooks au lieu de books. Tapez « clean » dans la recherche !",
    ],
    code: `
0|const [search, setSearch] = useState("");

1|const visibleBooks = books.filter((book) =>
1|  book.title.toLowerCase().includes(search.toLowerCase())
1|);

0|<input
0|  value={search}
0|  onChange={(event) => setSearch(event.target.value)}
0|  placeholder="Rechercher un titre"
0|/>

2|{visibleBooks.length === 0 && <p>Aucun livre trouvé.</p>}

<ul>
0-1|  {books.map((book) => (
2|  {visibleBooks.map((book) => (
    <BookCard key={book.id} book={book} ... />
  ))}
</ul>`,
  },
};
