# Revisions Bac Marine 2026

Site statique de revision du bac pour Marine.

Le site met en forme les contenus de revision produits dans `contenu/`, les annales PDF de mathematiques dans `annales-maths/`, et le planning strict dans `site-data/schedule.json`.

## Lancer en local

Depuis ce dossier :

```bash
python3 -m http.server 4173
```

Puis ouvrir :

```text
http://localhost:4173
```

Il vaut mieux utiliser un petit serveur local plutot que d'ouvrir directement `index.html`, car le site charge des fichiers JSON et Markdown.

## Deploiement GitHub Pages

Le site est statique : il suffit de publier la racine du depot avec GitHub Pages.

Le fichier `.nojekyll` doit rester a la racine. Il evite que GitHub Pages transforme ou masque les fichiers Markdown contenus dans `contenu/`, car l'application les charge directement.

Fichiers principaux :

- `index.html`
- `styles.css`
- `app.js`
- `site-data/schedule.json`
- `contenu/index.json`
- `annales-maths/sources.json`

## Rendu des formules

Les formules sont en LaTeX et rendues par MathJax. Les schemas Mermaid sont aussi pris en charge.
