# Books Management System · React State & Events · NOVA 2.0

Une petite bibliothèque en React : afficher, rechercher, ajouter, emprunter, mettre en favori et supprimer des livres.

```bash
git clone https://github.com/bramz-00/nova-react-state-events.git
cd nova-react-state-events
npm install
npm run dev
```

## Les fichiers

| Fichier | Rôle | Notions |
|---|---|---|
| `src/App.jsx` | Le parent : les states `books` et `search`, les fonctions | `useState`, `.map()`, `.filter()`, spread |
| `src/components/Header.jsx` | Les compteurs (livres, disponibles, favoris) | props |
| `src/components/SearchBar.jsx` | La recherche | input contrôlé, `onChange` |
| `src/components/BookForm.jsx` | Ajouter un livre (states `title` et `author`) | `onSubmit`, `preventDefault` |
| `src/components/BookCard.jsx` | Une carte de livre | props, `onClick`, fonctions en props |
| `src/data/books.js` | Les livres de départ | |

## Exercices

1. **Pop-up détails** : un clic sur un livre ouvre un pop-up avec son titre, son auteur, son statut et un bouton Fermer (state `selectedBook`)
2. **Pop-up d'ajout** : le formulaire « Ajouter un livre » s'ouvre dans un pop-up (state `isFormOpen`)
3. **Tout rendre** : un bouton qui rend tous les livres disponibles
4. **Catégories** : un champ catégorie et un filtre

## La présentation

Le PowerPoint de la session, sur la page [Releases](https://github.com/bramz-00/nova-react-state-events/releases/tag/v1.0) :

- Français : [Zakaria-Braham-React-State-Events-2026-12-10-FR.pptx](https://github.com/bramz-00/nova-react-state-events/releases/download/v1.0/Zakaria-Braham-React-State-Events-2026-12-10-FR.pptx)
- English: [Zakaria-Braham-React-State-Events-2026-12-10-EN.pptx](https://github.com/bramz-00/nova-react-state-events/releases/download/v1.0/Zakaria-Braham-React-State-Events-2026-12-10-EN.pptx)
