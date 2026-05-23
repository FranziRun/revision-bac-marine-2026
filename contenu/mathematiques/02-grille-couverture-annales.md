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

## Extension premium : diagnostic par chapitre

Cette grille sert a eviter un piege frequent : faire beaucoup d'annales sans savoir ce qu'elles ont vraiment apporte. Apres chaque PDF, Marine doit cocher les chapitres vus et qualifier le niveau de maitrise.

### Tableau de suivi global

| Chapitre | Vu dans au moins 2 annales | Niveau actuel | Action |
|---|---|---|---|
| Suites |  | A/B/C/D |  |
| Limites de suites |  | A/B/C/D |  |
| Fonctions et variations |  | A/B/C/D |  |
| Derivation |  | A/B/C/D |  |
| Convexite |  | A/B/C/D |  |
| Exponentielle |  | A/B/C/D |  |
| Logarithme |  | A/B/C/D |  |
| Primitives / aires |  | A/B/C/D |  |
| Equations differentielles |  | A/B/C/D |  |
| Probabilites conditionnelles |  | A/B/C/D |  |
| Loi binomiale |  | A/B/C/D |  |
| Variables aleatoires |  | A/B/C/D |  |
| Geometrie dans l'espace |  | A/B/C/D |  |
| Algorithmique / Python |  | A/B/C/D |  |

## Comment choisir les questions a refaire

Ne pas refaire automatiquement tout un sujet. Choisir selon l'erreur.

| Type d'erreur | Refaire quoi ? |
|---|---|
| Erreur de calcul isolee | La question uniquement, en 5-10 minutes |
| Methode non reconnue | Tout le sous-exercice |
| Chapitre fragile | Revoir le cours puis refaire un exercice similaire d'une autre annale |
| Mauvaise gestion du temps | Refaire l'exercice avec limite de temps |
| Redaction insuffisante | Reprendre uniquement les justifications |

## Auto-diagnostic detaille apres une annale

```markdown
## Diagnostic annale

- Sujet :
- Date :
- Temps reel :
- Ressenti general :

### Temps par exercice

| Exercice | Temps passe | Resultat | Decision |
|---|---:|---|---|
| 1 |  | A/B/C/D |  |
| 2 |  | A/B/C/D |  |
| 3 |  | A/B/C/D |  |
| 4 |  | A/B/C/D |  |

### Erreurs classees

- Cours non su :
- Methode non reconnue :
- Calcul :
- Lecture de l'enonce :
- Redaction :
- Gestion calculatrice :

### Plan de reprise

1. Question a refaire en priorite :
2. Chapitre a relire :
3. Automatisme a apprendre :
```

## Couverture minimale avant le 14 juin

Avant le dernier jour, Marine doit avoir rencontre au moins :

- deux exercices de suites ;
- deux exercices de probabilites ;
- deux exercices de geometrie dans l'espace ;
- deux exercices d'analyse avec exponentielle ou logarithme ;
- un exercice avec equation differentielle ;
- un exercice avec primitive ou aire ;
- deux questions d'algorithmique ou Python si presentes dans les sujets ;
- plusieurs questions de convexite.

Si un chapitre n'a ete vu qu'une fois, il devient prioritaire pour le sujet de reserve.

## Regles de securite en maths

Pendant une annale :

- ecrire les domaines avant de deriver ;
- verifier les unites ou interpretations quand le sujet est contextualise ;
- encadrer les resultats numeriques ;
- ne pas arrondir trop tot ;
- citer le theoreme utilise quand la question demande de justifier ;
- pour une recurrence, faire initialisation, heredite, conclusion ;
- pour une probabilite, definir clairement les evenements.

## Ce que le site doit afficher pour les maths

Le site doit rester fidele a la regle de depart : en mathematiques, le contenu renvoie aux annales. Les fiches servent seulement a organiser le travail :

- ouvrir le PDF ;
- cocher les chapitres presents ;
- remplir la grille ;
- choisir les questions a refaire ;
- selectionner le sujet de reserve.

Aucune correction complete maison ne doit etre ajoutee dans ces fiches, afin de garder l'objectif : entrainement par sujets officiels recents.

## Grille de decision pour le dernier sujet

Le dernier sujet ne doit pas etre choisi au hasard. Il sert a couvrir la lacune la plus couteuse.

| Diagnostic apres 5 sujets | Derniere action conseillee |
|---|---|
| Beaucoup d'erreurs en probabilites | refaire un exercice probabilites deja rencontre puis sujet avec probas fortes |
| Geometrie lente ou confuse | choisir un sujet avec plans, droites et produit scalaire |
| Analyse fragile | choisir un sujet avec variations, exponentielle/logarithme |
| Suites mal maitrisees | refaire recurrence + limite avant sujet |
| Trop d'erreurs de temps | faire seulement 2 exercices en 1h45 chrono |

## Questions a poser apres chaque PDF

1. Quel exercice aurait rapporte le plus vite des points ?
2. Quelle question m'a bloquee par manque de cours ?
3. Quelle question m'a bloquee par manque de methode ?
4. Ai-je perdu du temps a chercher une idee au lieu de passer ?
5. Ai-je correctement redige les justifications simples ?
6. Quel chapitre doit etre revu avant la prochaine annale ?

## Synthese finale des annales

```markdown
## Synthese maths finale

- Nombre d'annales traitees :
- Sujet le mieux reussi :
- Sujet le plus difficile :
- Chapitre le plus solide :
- Chapitre le plus fragile :
- Erreur recurrente principale :
- Strategie pour le jour J :
```

Cette synthese vaut mieux qu'une correction longue : elle transforme les annales en decisions de revision.

## Grille de confiance

Apres chaque chapitre, Marine peut noter sa confiance de 1 a 4.

| Niveau | Sens | Action |
|---|---|---|
| 4 | Je sais demarrer vite et rediger | garder en entretien |
| 3 | Je comprends mais je peux perdre des points | refaire une question courte |
| 2 | Je reconnais le chapitre mais je bloque | revoir methode + question d'annale |
| 1 | Je ne sais pas demarrer | reprendre cours avant annale |

Le dernier jour, il faut eviter de passer trop de temps sur les niveaux 4. Les points gagnables sont souvent dans les niveaux 2 et 3.
