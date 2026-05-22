---
matiere: mathematiques
theme: couverture programme par annales
notions: [annales, couverture, diagnostic, specialite mathematiques]
duree_conseillee: 2h
priorite: haute
type: grille-suivi
source_annales: https://eduscol.education.fr/5199/annales-des-epreuves-du-baccalaureat-des-voies-generale-et-technologique
---

# Grille de couverture des annales mathematiques

Regle : cette fiche ne cree aucun sujet. Elle sert a verifier que les PDF d'annales choisis couvrent tout le programme recent de specialite mathematiques.

## PDF disponibles

Les PDF locaux sont :

1. `annales-maths/2025-metropole-sujet-1.pdf`
2. `annales-maths/2025-metropole-sujet-2.pdf`
3. `annales-maths/2025-asie-sujet-1.pdf`
4. `annales-maths/2025-amerique-nord-j1.pdf`
5. `annales-maths/2025-amerique-nord-j2.pdf`
6. `annales-maths/2024-metropole-sujet-1.pdf`
7. `annales-maths/2024-metropole-sujet-2.pdf`
8. `annales-maths/2024-asie-sujet-1.pdf`

Les sources sont dans `annales-maths/sources.json`.

## Verification avant utilisation

Pour chaque PDF :

- [ ] le fichier est bien un sujet de specialite mathematiques terminale generale ;
- [ ] la session date de 2023, 2024 ou 2025 ;
- [ ] le sujet n'est pas une correction ;
- [ ] le sujet comporte plusieurs exercices type bac ;
- [ ] le nom local respecte la convention.

## Matrice observee

Cette matrice vient de l'extraction texte des PDF. A confirmer rapidement a l'ouverture du PDF pendant la preparation.

| Chapitre | Couverture dans les 8 PDF | Commentaire |
|---|---|---|
| Suites | tres forte | recurrence, limites, suites auxiliaires, Python |
| Limites de suites | forte | plusieurs sujets avec convergence |
| Fonctions | tres forte | variations, graphiques, modelisation |
| Limites de fonctions | forte | analyse classique, logarithme/exponentielle |
| Derivation | tres forte | tangentes, signe de derivee |
| Convexite | tres forte | derivee seconde, points d'inflexion |
| Exponentielle | forte | fonctions, equations differentielles |
| Logarithme | forte | domaines, limites, suites avec ln |
| Primitives / aires | moyenne a forte | surtout 2025 M1, 2025 AN, 2024 Asie |
| Equations differentielles | forte | 2025 M1/M2, 2025 AN J1, 2024 M1/M2 |
| Probabilites conditionnelles | tres forte | arbres, conditionnement |
| Loi binomiale | tres forte | presque tous les sujets |
| Variables aleatoires | tres forte | esperance, variance, sommes |
| Geometrie dans l'espace | tres forte | plans, droites, orthogonalite, distances |
| Produit scalaire / orthogonalite | forte | inclus dans la geometrie |
| Algorithmique / Python | forte | plusieurs sujets avec scripts |

## Grille d'analyse apres chaque sujet

```markdown
## Bilan annale

- Sujet :
- Date :
- Temps reel :
- Note estimee :

### Exercices

| Exercice | Chapitres | Fait ? | Bloquage | A refaire |
|---|---|---|---|---|
| 1 |  |  |  |  |
| 2 |  |  |  |  |
| 3 |  |  |  |  |
| 4 |  |  |  |  |

### Erreurs

- Erreur de cours :
- Erreur de calcul :
- Erreur de lecture d'enonce :
- Erreur de redaction :
- Chapitre prioritaire a revoir :
```

## Strategie de choix du sixieme sujet

Apres cinq annales :

- si les primitives/aires restent faibles, choisir `2024-asie-sujet-1.pdf` ;
- si les equations differentielles restent faibles, choisir `2025-metropole-sujet-2.pdf` ou `2024-metropole-sujet-2.pdf` ;
- si la geometrie bloque, choisir `2025-metropole-sujet-2.pdf` ou `2025-amerique-nord-j2.pdf` ;
- si les probabilites prennent trop de temps, choisir `2025-asie-sujet-1.pdf` puis refaire uniquement l'exercice probabilites.

## Ce qui est interdit dans ce dossier

- Inventer un exercice pour "combler" un chapitre.
- Rediger une correction complete maison.
- Utiliser un sujet trop ancien si des sujets 2023-2025 sont disponibles.
- Melanger specialite mathematiques et maths complementaires.
