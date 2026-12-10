# React : state & events · NOVA 2.0

Workshop « React State & Event Handling » : on construit un **Books Management System**
(ajouter, emprunter, supprimer et rechercher des livres) avec `useState` et les events.

## Lancer le projet

```bash
git clone https://github.com/bramz-00/nova-react-state-events.git
cd nova-react-state-events
npm install
npm run dev
```

Ouvrez l'adresse affichée (en général http://localhost:5173), puis :

| Adresse | Ce que c'est |
|---|---|
| `/` | Tous les exemples, partie par partie. Sous chaque exemple, **« Voir le code »** affiche le code étape par étape |
| `/#workshop` | **La page du workshop** : le design est prêt, il ne reste que la logique React à écrire |
| `/#slides` | La présentation (→ ou Espace pour avancer, ← pour revenir, F pour le plein écran) |

## La présentation

- Dans le navigateur : `/#slides` (ci-dessus)
- En PowerPoint : [`presentation/React-State-Events-Slides.pptx`](presentation/React-State-Events-Slides.pptx)

## Le workshop

Le fichier à compléter est `src/workshop/Workshop.jsx`. Le style est prêt dans `src/workshop/workshop.css` :
chaque classe regroupe des classes **Tailwind** avec `@apply`, donc dans le JSX on écrit juste `className="book-card"`.

Les livres de départ sont dans `src/workshop/books.json` :

```jsx
import booksData from "./books.json";

const [books, setBooks] = useState(booksData);
```

Chaque livre : `{ id, title, author, category, price, available }`.

Les classes :

| Classe | Élément |
|---|---|
| `library`, `library-header`, `library-title`, `library-count` | la page, l'en-tête, le titre, le compteur « 2 / 3 disponibles » |
| `book-form`, `field`, `search` | le formulaire d'ajout, les champs, la barre de recherche |
| `btn`, `btn-primary`, `btn-danger` | les boutons |
| `book-list`, `book-card`, `is-borrowed` | la liste, la carte d'un livre, une carte de livre emprunté |
| `book-title`, `book-meta`, `book-actions` | le titre, l'auteur, les boutons d'une carte |
| `badge`, `badge-available`, `badge-borrowed` | les étiquettes Disponible / Emprunté |
| `empty` | le message « Aucun livre trouvé. » |

Les étapes :

1. **Le catalogue** : un state `books` (avec `books.json`), un composant `BookCard` et `.map()`
2. **Ajouter un livre** : deux inputs contrôlés, `onSubmit`, `preventDefault`, `[...books, newBook]`
3. **Emprunter et supprimer** : `.map()` pour modifier, `.filter()` pour supprimer, des fonctions passées en props
4. **Rechercher** : un state `search` et une liste calculée `visibleBooks`

La solution est dans `src/books/BooksManager.jsx`.

## Les fichiers

| Fichier | Contenu |
|---|---|
| `src/books/RealLife.jsx` | Dans la vraie vie : liker une publication, une quantité (+ / -), une liste de livres |
| `src/books/Concepts.jsx` | Parties 1 à 6 : variable normale, useState, re-render, onClick / onChange, input contrôlé, `.map()` |
| `src/books/BooksManager.jsx` | Le workshop terminé |
| `src/books/snippets.js` | Le code affiché dans les slides et dans « Voir le code » |
| `src/workshop/` | La page du workshop à compléter |
| `src/slides/` | La présentation |
| `src/bookstore/`, `src/hobby/`, `src/exercises/` | D'autres exemples (boutique NOVA Books, Hobby List, exercices) |
