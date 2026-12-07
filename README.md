# Notre petit monde

Un carnet de souvenirs romantique, local et sans base de données, réalisé avec React, Vite et Tailwind CSS.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvre ensuite l’adresse affichée par Vite. Pour vérifier la version de production :

```bash
npm run build
npm run preview
```

## Personnaliser le cadeau

- Modifie tous les prénoms, dates, textes, légendes et chemins de médias dans `src/data/souvenirs.js`.
- Dépose les photos dans `public/photos` puis utilise un chemin comme `/photos/notre-photo.jpg`.
- Dépose la chanson et les vocaux dans `public/audio` puis utilise un chemin comme `/audio/notre-chanson.mp3`.
- Une date doit être écrite au format `AAAA-MM-JJ`. Le compteur reste masqué si elle est vide, invalide ou future.
- Le lecteur de la chanson reste masqué tant que `chanson.fichier` est vide.

Les cadres de démonstration restent visibles tant qu’aucune photo n’est renseignée ou si un fichier est introuvable.
