---
matiere: physique-chimie
theme: acide-base, titrages et cinetique
notions: [pH, pKa, couples acide-base, titrage, equivalence, cinetique, demi-reaction]
duree_conseillee: 8h
priorite: haute
type: cours-exercices
source_programme: https://eduscol.education.fr/document/22669/download
---

# Acide-base, titrages et cinetique

## 1. Couples acide-base

Un acide de Bronsted cede un proton $H^+$. Une base de Bronsted capte un proton $H^+$.

Couple :

$$AH / A^-$$

Demi-equation :

$$AH \\rightleftharpoons A^- + H^+$$

Avec l'eau :

$$AH + H_2O \\rightleftharpoons A^- + H_3O^+$$

## 2. pH et concentration en ions oxonium

Pour une solution aqueuse diluee :

$$pH = -\\log[H_3O^+]$$

Donc :

$$[H_3O^+] = 10^{-pH}$$

Attention : la concentration est en mol.L$^{-1}$.

## 3. Constante d'acidite et $pK_a$

Pour le couple $AH/A^-$ :

$$K_a = \\frac{[A^-][H_3O^+]}{[AH]}$$

$$pK_a = -\\log K_a$$

Relation de Henderson-Hasselbalch :

$$pH = pK_a + \\log\\left(\\frac{[A^-]}{[AH]}\\right)$$

Conditions : solution contenant les deux formes du couple, comportement ideal, concentrations d'equilibre.

Diagramme de predominance :

```mermaid
flowchart LR
  A["pH < pKa : AH predomine"] --> B["pH = pKa : [AH]=[A-]"]
  B --> C["pH > pKa : A- predomine"]
```

## 4. Titrage

Un titrage sert a determiner la quantite ou concentration d'une espece par reaction avec une espece titrante connue.

A l'equivalence, les reactifs ont ete introduits dans les proportions stoechiometriques.

Pour :

$$aA + bB \\rightarrow produits$$

a l'equivalence :

$$\\frac{n_A}{a} = \\frac{n_B}{b}$$

Si $B$ est titrant :

$$\\frac{C_A V_A}{a} = \\frac{C_B V_E}{b}$$

## 5. Reperer l'equivalence

- pH-metrie : saut de pH, point d'inflexion.
- Conductimetrie : rupture de pente.
- Colorimetrie : changement de couleur d'un indicateur choisi.

Schema de titrage :

```mermaid
flowchart TD
  A[Burette : solution titrante connue] --> B[Becher : solution titree]
  B --> C[Reaction support rapide, totale, unique]
  C --> D[Equivalence]
  D --> E[Concentration inconnue]
```

## 6. Cinetique chimique

La cinetique etudie la vitesse d'evolution d'un systeme chimique.

Facteurs cinetiques :

- temperature ;
- concentration des reactifs ;
- catalyseur ;
- surface de contact ;
- solvant ou milieu.

Temps de demi-reaction :

$$t_{1/2} : x(t_{1/2}) = \\frac{x_f}{2}$$

Plus $t_{1/2}$ est petit, plus la transformation est rapide.

## 7. Exercices

### Exercice 1 : pH

Une solution a $[H_3O^+] = 2,0\\times10^{-3}\\,mol.L^{-1}$.

1. Calculer le pH.
2. Dire si la solution est acide ou basique.

Correction courte : $pH = -\\log(2,0\\times10^{-3}) \\approx 2,70$, solution acide.

### Exercice 2 : titrage acide-base

On dose $V_A = 20,0\\,mL$ d'acide ethanoique par une solution de soude de concentration $C_B = 0,100\\,mol.L^{-1}$. L'equivalence est observee pour $V_E = 12,4\\,mL$. La reaction est de proportion 1:1.

1. Ecrire la relation a l'equivalence.
2. Calculer $C_A$.

Correction courte :

$$C_A V_A = C_B V_E$$

$$C_A = \\frac{0,100\\times12,4}{20,0}=6,20\\times10^{-2}\\,mol.L^{-1}$$

### Exercice 3 : cinetique

Un suivi donne $x_f = 8,0\\,mmol$. On lit sur la courbe que $x=4,0\\,mmol$ est atteint a $120\\,s$.

1. Determiner $t_{1/2}$.
2. Que devient approximativement $t_{1/2}$ si la temperature augmente fortement ?

Points de verification : $t_{1/2}=120\\,s$ ; il diminue si la reaction est acceleree.
