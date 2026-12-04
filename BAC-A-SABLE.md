# Bac à sable (branche `integration-test`)

Ici, tout le monde peut essayer ses idées. Le site en ligne vient de `main` : cette branche ne le modifie pas.

## La première fois

```bash
git fetch origin
git switch integration-test
```

## À chaque modification

```bash
git pull
git add <tes fichiers>
git commit -m "ce que tu as fait"
git pull
git push
```

## Tester

Ouvrir le dossier dans VS Code, cliquer sur **Go Live**, puis ouvrir `index.html`.

## Règles

- Rester sur `integration-test`. Ne pas pousser sur `main`.
- Prévenir avant de modifier le fichier de quelqu'un d'autre.
- Petits commits, souvent.
- Une fusion vers `main` se décide en équipe.

## À corriger

- La frise (`frise.html`) affiche 4 exemples écrits en dur, pas les œuvres de `data.json`.
- `salles.js` (Front B) n'est pas branché : sa fonction `afficherSalle` porte le même nom que celle de `app.js`.
- `vice-city.json` est demandé par `vice-city.js` mais n'existe pas.
- `makiplays-retrowave.gif` et `logo.png` sont trop lourds (limite : 150 Ko).
- `data.json` n'a pas encore les questions (`question`, `choix`, `reponse`).
