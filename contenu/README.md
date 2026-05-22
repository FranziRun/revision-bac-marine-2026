# Contenus Bac Marine 2026

Base editoriale en Markdown enrichi pour alimenter ensuite le site de revision.

Objectif : produire des contenus directement utiles pour reviser et pour construire des copies solides au bac, avant toute question d'interface.

## Sources de cadrage

- Philosophie terminale generale : https://eduscol.education.fr/document/24043/download
- Ressources philosophie Eduscol : https://eduscol.education.fr/1702/programmes-et-ressources-en-philosophie-voie-gt
- Physique-chimie terminale generale : https://eduscol.education.fr/document/22669/download
- Annales du baccalaureat : https://eduscol.education.fr/5199/annales-des-epreuves-du-baccalaureat-des-voies-generale-et-technologique

## Conventions

- Les formules sont ecrites en LaTeX inline `$...$` ou bloc `$$...$$`.
- Les schemas sont en Mermaid quand ils sont conceptuels et en SVG plus tard si le futur site exige un rendu pixel-perfect.
- Les citations philosophiques sont courtes, attribuees, et accompagnees d'un usage possible en dissertation.
- Les mathematiques ne contiennent aucun sujet invente : uniquement des annales officielles ou a telecharger.

## Structure

- `philosophie/` : methodes, fiches de notions, banque de sujets corriges.
- `physique-chimie/` : formulaire, cours rigoureux, exercices d'application.
- `mathematiques/` : selection d'annales recentes et fiches d'exploitation.
- `00-parcours-120h.md` : ordre conseille d'utilisation sur les 15 jours.
- `validation-premium.md` : controle qualite de la base de contenus.
- `index.json` : index exploitable par le futur site.

## Etat

Version premium prete pour revision, sous reserve de l'ajout des PDF d'annales mathematiques dans `annales-maths/`.
