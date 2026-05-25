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

## 8. Cours approfondi : acide faible, base faible et predominance

Un couple acide-base $AH/A^-$ est caracterise par sa constante $K_a$. Plus $K_a$ est grand, plus l'acide cede facilement son proton a l'eau. Comme les valeurs de $K_a$ sont souvent tres petites, on utilise $pK_a$ :

$$pK_a=-\log K_a$$

Plus le $pK_a$ est petit, plus l'acide est fort. Pour comparer deux couples, il faut toujours regarder le $pK_a$ dans le bon sens.

### Relation entre pH et predominance

Pour le couple $AH/A^-$ :

- si $pH<pK_a$, la forme acide $AH$ predomine ;
- si $pH=pK_a$, les deux formes ont des concentrations egales ;
- si $pH>pK_a$, la forme basique $A^-$ predomine.

La relation de Henderson-Hasselbalch se lit qualitativement :

$$pH=pK_a+\log\left(\frac{[A^-]}{[AH]}\right)$$

Si le rapport $\frac{[A^-]}{[AH]}$ vaut $10$, alors $pH=pK_a+1$. Si le rapport vaut $0,1$, alors $pH=pK_a-1$.

### Erreurs classiques

| Erreur | Pourquoi c'est faux | Reflexe |
|---|---|---|
| Dire qu'a $pH=pK_a$ il y a neutralite | Non, neutralite signifie $pH=7$ a $25^\circ C$ | $pH=pK_a$ signifie $[AH]=[A^-]$ |
| Confondre acide fort et solution concentree | La force depend de la reaction avec l'eau, pas de la concentration | Distinguer force et concentration |
| Utiliser Henderson partout | La relation suppose les deux formes presentes | Verifier le contexte |
| Oublier les volumes en litres | $C$ est souvent en mol.L$^{-1}$ | Convertir les mL en L si besoin |

## 9. Titrage : methode complete de redaction

Un titrage de bac doit etre redige comme un raisonnement, pas comme une formule jetee.

1. Identifier l'espece titree et l'espece titrante.
2. Ecrire l'equation support.
3. Verifier que la reaction est rapide, totale et unique.
4. Definir l'equivalence : changement de reactif limitant.
5. Ecrire la relation stoechiometrique.
6. Remplacer par $n=CV$.
7. Calculer avec des volumes coherents.
8. Donner l'unite et un nombre de chiffres significatifs raisonnable.

### Exemple general

Pour :

$$aA+bB\rightarrow produits$$

si $A$ est titree et $B$ titrante, a l'equivalence :

$$\frac{n_A}{a}=\frac{n_B}{b}$$

donc :

$$\frac{C_A V_A}{a}=\frac{C_B V_E}{b}$$

Attention : si les coefficients ne sont pas 1 et 1, on ne peut pas ecrire directement $C_AV_A=C_BV_E$.

### Exploiter une courbe pH-metrique

Pour une courbe $pH=f(V)$ :

- avant l'equivalence, l'espece titree est en exces ;
- autour de l'equivalence, le pH varie fortement ;
- apres l'equivalence, l'espece titrante est en exces.

Methodes de reperage :

- methode des tangentes paralleles ;
- maximum de la derivee $\frac{dpH}{dV}$ ;
- lecture du saut de pH si l'exercice reste qualitatif.

## 10. Cinetique : aller au-dela de $t_{1/2}$

La vitesse volumique de disparition ou d'apparition est reliee a la pente d'une courbe. Si on suit l'avancement $x(t)$, la vitesse de reaction diminue souvent car les reactifs sont consommes.

Pour une courbe $x=f(t)$ :

- la pente de la tangente donne la vitesse instantanee d'evolution de $x$ ;
- au debut, la pente est souvent forte ;
- a la fin, la courbe se stabilise vers $x_f$.

Facteurs :

| Facteur | Effet attendu | Explication |
|---|---|---|
| Temperature plus elevee | reaction plus rapide | chocs plus efficaces |
| Concentration plus grande | reaction plus rapide | chocs plus frequents |
| Catalyseur | reaction plus rapide | chemin reactionnel plus favorable |
| Surface de contact plus grande | reaction plus rapide | plus de contact entre reactifs |

Un catalyseur ne modifie pas l'etat final d'equilibre ; il permet seulement de l'atteindre plus vite.

## 11. Exercices experimentaux

### Exercice 4 : choix d'un indicateur colore

On titre un acide faible par une base forte. Le saut de pH autour de l'equivalence va de $pH=7,8$ a $pH=10,5$.

Indicateurs disponibles :

| Indicateur | Zone de virage |
|---|---|
| Helianthine | 3,1 - 4,4 |
| Bleu de bromothymol | 6,0 - 7,6 |
| Phenolphtaleine | 8,2 - 10,0 |

Questions :

1. Quel indicateur choisir ?
2. Pourquoi les deux autres sont-ils moins adaptes ?
3. Quelle erreur experimentale apparait si l'indicateur vire trop tot ?

Correction courte : phenolphtaleine, car sa zone de virage est dans le saut de pH ; un virage trop tot sous-estime $V_E$.

### Exercice 5 : cinetique par conductimetrie

Une reaction produit des ions en solution. On mesure la conductivite $\sigma(t)$ et on observe qu'elle augmente puis atteint un palier.

1. Pourquoi la conductivite augmente-t-elle ?
2. Que signifie le palier ?
3. Comment determiner un temps de demi-reaction a partir de $\sigma(t)$ ?

Points de verification : production d'ions ; etat final atteint ; lire le temps pour lequel $\sigma$ a parcouru la moitie de sa variation totale.

### Exercice 6 : titrage avec coefficients

On titre $V_A=15,0\,mL$ d'une solution de $H_2O_2$ par une solution de permanganate $MnO_4^-$ de concentration $C_B=2,00\times10^{-2}\,mol.L^{-1}$. En milieu acide :

$$2MnO_4^-+5H_2O_2+6H^+\rightarrow2Mn^{2+}+5O_2+8H_2O$$

L'equivalence est obtenue pour $V_E=18,4\,mL$.

1. Ecrire la relation stoechiometrique a l'equivalence.
2. Calculer $C_A$.

Correction guidee :

$$\frac{n(MnO_4^-)}{2}=\frac{n(H_2O_2)}{5}$$

donc :

$$\frac{C_BV_E}{2}=\frac{C_AV_A}{5}$$

$$C_A=\frac{5C_BV_E}{2V_A}$$

Resultat : $C_A\approx6,13\times10^{-2}\,mol.L^{-1}$.

## 12. Routine de 4h pour le mercredi 27 mai apres-midi

| Temps | Travail | Livrable |
|---:|---|---|
| 35 min | Refaire pH, $pK_a$, predominance | 8 questions flash |
| 50 min | Titrage : methode complete + coefficients | 2 relations d'equivalence |
| 45 min | Courbes pH/conductimetrie/cinetique | 3 lectures graphiques |
| 1h10 | Exercices 4 a 6 | Corrections annotees |
| 25 min | Fiche erreurs classiques | 6 pieges personnels |
| 15 min | Memorisation active | Formules sans regarder |

## 13. Auto-test final

1. Que signifie $pH=pK_a$ pour un couple $AH/A^-$ ?
2. Pourquoi une reaction lente peut-elle etre totale ?
3. Pourquoi un catalyseur ne change-t-il pas l'etat final ?
4. Quelle phrase definit l'equivalence ?
5. Quelle grandeur lit-on pour determiner $t_{1/2}$ ?

Reponses : concentrations egales des deux formes ; rapidite et avancement final sont deux questions differentes ; il accelere les deux sens de l'evolution sans modifier l'equilibre ; les reactifs sont introduits dans les proportions stoechiometriques ; la date ou l'avancement atteint la moitie de sa valeur finale.

## 14. Approfondissement : solution tampon et choix du modele

Une solution tampon est une solution dont le pH varie peu lorsqu'on ajoute une petite quantite d'acide ou de base, ou lorsqu'on dilue moderement. Elle contient en general un acide faible $AH$ et sa base conjuguee $A^-$ en quantites comparables.

La relation :

$$pH=pK_a+\log\left(\frac{[A^-]}{[AH]}\right)$$

montre que le pH depend surtout du rapport des deux concentrations. Si on dilue les deux especes dans les memes proportions, le rapport change peu : le pH varie peu.

Exemple : dans le sang, des couples acide-base contribuent a maintenir un pH dans une zone etroite. Au bac, il ne faut pas entrer dans une biochimie detaillee ; il faut retenir l'idee de regulation par couple acide/base conjugue.

### Exercice avance 7 : tampon

On prepare une solution contenant $[AH]=2,0\times10^{-2}\,mol.L^{-1}$ et $[A^-]=5,0\times10^{-2}\,mol.L^{-1}$. On donne $pK_a=4,8$.

1. Calculer le pH.
2. Dire quelle forme predomine.
3. Expliquer qualitativement pourquoi l'ajout d'une faible quantite d'acide fait peu varier le pH.

Correction :

$$pH=4,8+\log\left(\frac{5,0\times10^{-2}}{2,0\times10^{-2}}\right)$$

$$pH=4,8+\log(2,5)\approx5,2$$

La forme basique $A^-$ predomine car $pH>pK_a$. Un ajout d'acide consomme une partie de $A^-$ pour reformer $AH$, ce qui limite la variation du rapport.

## 15. Titrage difficile : melange et choix de l'indicateur

Dans un sujet plus avance, il peut y avoir plusieurs difficultes en meme temps :

- dilution avant titrage ;
- reaction avec coefficients ;
- choix d'un indicateur ;
- interpretation d'une courbe ;
- incertitude sur $V_E$.

La strategie reste toujours la meme : remonter a la quantite de matiere dans le prelevement, puis corriger la dilution si besoin.

### Exercice avance 8 : dosage apres dilution

Une solution commerciale d'acide est diluee 25 fois. On preleve $V_A=20,0\,mL$ de la solution diluee. On titre par une base de concentration $C_B=0,0500\,mol.L^{-1}$. L'equivalence est atteinte pour $V_E=16,8\,mL$. La reaction est 1:1.

1. Calculer la concentration de la solution diluee.
2. Calculer la concentration de la solution commerciale.
3. Si l'incertitude sur $V_E$ vaut $0,1\,mL$, expliquer qualitativement son effet sur la concentration.

Correction :

$$C_A=\frac{C_BV_E}{V_A}=\frac{0,0500\times16,8}{20,0}=4,20\times10^{-2}\,mol.L^{-1}$$

La solution commerciale est 25 fois plus concentree :

$$C_0=1,05\,mol.L^{-1}$$

Si $V_E$ est surestime, $C_A$ puis $C_0$ sont surestimees. L'erreur relative sur la concentration suit directement celle sur $V_E$ si les autres grandeurs sont supposees exactes.

## 16. Cinetique avancee : lecture de vitesse

Si une courbe donne $x(t)$, la vitesse volumique de reaction peut etre reliee a la pente :

$$v(t)=\frac{1}{V}\frac{dx}{dt}$$

Au lycee, on ne demande pas toujours un calcul differentiel complet, mais il faut savoir interpreter :

- pente forte : evolution rapide ;
- pente faible : evolution lente ;
- pente nulle : etat final atteint ;
- tangente a l'origine : vitesse initiale.

### Exercice avance 9 : comparer deux experiences

Deux experiences suivent la meme reaction. Dans l'experience A, $t_{1/2}=40\,s$. Dans l'experience B, $t_{1/2}=120\,s$. Les quantites initiales sont identiques.

1. Quelle experience est la plus rapide ?
2. Proposer deux causes possibles.
3. Le fait que A soit plus rapide prouve-t-il que son avancement final est plus grand ?

Reponses : A est plus rapide ; temperature plus elevee, catalyseur, concentrations plus grandes ; non, rapidite et etat final sont deux informations differentes.
