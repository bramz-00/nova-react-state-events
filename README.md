# Workshop React · Books Management System · NOVA 2.0

```bash
git clone https://github.com/bramz-00/nova-react-state-events.git
cd nova-react-state-events
npm install
npm run dev
```

Tout se passe dans `src/App.jsx` : le design est prêt (classes Tailwind), les livres sont dans `BOOKS`.
Il reste à le rendre interactif avec `useState` et les events :

1. **Le catalogue** : un state `books` et `.map()`
2. **Ajouter un livre** : deux inputs contrôlés, `onSubmit`, `preventDefault`
3. **Emprunter et supprimer** : `.map()` pour modifier, `.filter()` pour supprimer
4. **Rechercher** : un state `search` et une liste filtrée

La présentation (PowerPoint) : [Releases](https://github.com/bramz-00/nova-react-state-events/releases/tag/v1.0)
