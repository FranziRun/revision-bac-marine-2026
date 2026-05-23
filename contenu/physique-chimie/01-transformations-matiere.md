---
matiere: physique-chimie
theme: constitution et transformations de la matiere
notions: [avancement, tableau d'avancement, equilibre, quotient reactionnel, oxydoreduction]
duree_conseillee: 8h
priorite: haute
type: cours-exercices
source_programme: https://eduscol.education.fr/document/22669/download
---

# Transformations de la matiere

## 1. Decrire une transformation chimique

Une transformation chimique modifie les especes chimiques presentes. Elle se modelise par une equation de reaction equilibree.

Exemple :

$$aA + bB \\rightarrow cC + dD$$

Les coefficients stoechiometriques indiquent les proportions en quantite de matiere.

## 2. Avancement

L'avancement $x$ mesure l'evolution d'une reaction. Pour une equation :

$$aA + bB \\rightarrow cC + dD$$

on ecrit :

| Etat | $A$ | $B$ | $C$ | $D$ |
|---|---:|---:|---:|---:|
| Initial | $n_{A,0}$ | $n_{B,0}$ | $n_{C,0}$ | $n_{D,0}$ |
| Evolution | $-ax$ | $-bx$ | $+cx$ | $+dx$ |
| Final | $n_{A,0}-ax_f$ | $n_{B,0}-bx_f$ | $n_{C,0}+cx_f$ | $n_{D,0}+dx_f$ |

Le reactif limitant est celui qui donne la plus petite valeur de :

$$x_{max} = \\frac{n_{reactif,0}}{coefficient}$$

Si $x_f = x_{max}$, la transformation est totale. Si $x_f < x_{max}$, elle est limitee.

## 3. Quotient reactionnel et equilibre

Pour une reaction :

$$aA + bB \\rightleftharpoons cC + dD$$

le quotient reactionnel s'ecrit, pour des solutes :

$$Q_r = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$$

A l'equilibre :

$$Q_{r,eq} = K$$

Sens d'evolution :

- si $Q_r < K$, le systeme evolue dans le sens direct ;
- si $Q_r > K$, le systeme evolue dans le sens inverse ;
- si $Q_r = K$, le systeme est a l'equilibre.

```mermaid
flowchart LR
  A[Calculer Qr initial] --> B{Comparer a K}
  B -->|Qr < K| C[Sens direct]
  B -->|Qr > K| D[Sens inverse]
  B -->|Qr = K| E[Equilibre]
```

## 4. Oxydoreduction

Une reaction d'oxydoreduction met en jeu un transfert d'electrons.

- Oxydant : espece qui capte des electrons.
- Reducteur : espece qui cede des electrons.

Demi-equation :

$$Ox + n e^- \\rightleftharpoons Red$$

Methode d'equilibrage en milieu acide :

1. Equilibrer les atomes autres que H et O.
2. Equilibrer O avec $H_2O$.
3. Equilibrer H avec $H^+$.
4. Equilibrer les charges avec $e^-$.
5. Combiner les demi-equations pour eliminer les electrons.

Exemple classique :

$$MnO_4^- + 8H^+ + 5e^- \\rightarrow Mn^{2+} + 4H_2O$$

## 5. Methodes bac

### Trouver le reactif limitant

1. Calculer les quantites initiales $n_i$.
2. Diviser chaque quantite par son coefficient stoechiometrique.
3. La plus petite valeur donne $x_{max}$ et le reactif limitant.
4. Utiliser $x_{max}$ pour trouver les quantites finales.

### Exploiter un equilibre

1. Ecrire le tableau d'avancement.
2. Exprimer les concentrations finales en fonction de $x_f$.
3. Ecrire $Q_{r,eq} = K$.
4. Resoudre ou approximer selon les donnees.

## 6. Exercices

### Exercice 1 : reactif limitant

On melange $n_0(Fe)=0,10\\,mol$ et $n_0(S)=0,060\\,mol$. La reaction est :

$$Fe + S \\rightarrow FeS$$

1. Determiner le reactif limitant.
2. Determiner la quantite finale de $FeS$.
3. Determiner la quantite restante du reactif en exces.

Points de verification : le soufre est limitant ; $n(FeS)=0,060\\,mol$.

### Exercice 2 : quotient reactionnel

Pour la reaction :

$$CH_3COOH + H_2O \\rightleftharpoons CH_3COO^- + H_3O^+$$

on donne $K = 1,6\\times 10^{-5}$. Dans une solution, $[CH_3COOH]=0,10\\,mol.L^{-1}$, $[CH_3COO^-]=1,0\\times 10^{-3}\\,mol.L^{-1}$, $[H_3O^+]=1,0\\times 10^{-4}\\,mol.L^{-1}$.

1. Calculer $Q_r$.
2. Prevoir le sens d'evolution.

Correction courte : $Q_r = 1,0\\times10^{-6}$ donc $Q_r<K$, evolution dans le sens direct.

## 7. Approfondissement : bien comprendre l'avancement

L'avancement n'est pas seulement une technique de tableau. C'est une grandeur qui mesure jusqu'ou la transformation a progresse.

Pour une reaction :

$$aA+bB\\rightarrow cC+dD$$

si l'avancement augmente de $\\Delta x$, alors :

- $A$ diminue de $a\\Delta x$ ;
- $B$ diminue de $b\\Delta x$ ;
- $C$ augmente de $c\\Delta x$ ;
- $D$ augmente de $d\\Delta x$.

Les coefficients stoechiometriques sont donc des "multiplicateurs d'avancement".

### Exemple complet

Reaction :

$$2Al + 3Cl_2 \\rightarrow 2AlCl_3$$

Donnees :

$$n_0(Al)=0,40\\,mol,\\quad n_0(Cl_2)=0,45\\,mol$$

Tableau :

| Etat | $Al$ | $Cl_2$ | $AlCl_3$ |
|---|---:|---:|---:|
| Initial | $0,40$ | $0,45$ | $0$ |
| Evolution | $-2x$ | $-3x$ | $+2x$ |
| Final | $0,40-2x_f$ | $0,45-3x_f$ | $2x_f$ |

Calcul de $x_{max}$ :

$$x_{max,Al}=\\frac{0,40}{2}=0,20\\,mol$$

$$x_{max,Cl_2}=\\frac{0,45}{3}=0,15\\,mol$$

Donc $Cl_2$ est limitant et :

$$x_{max}=0,15\\,mol$$

Quantites finales :

$$n_f(Al)=0,40-2\\times0,15=0,10\\,mol$$

$$n_f(Cl_2)=0$$

$$n_f(AlCl_3)=2\\times0,15=0,30\\,mol$$

## 8. Transformation totale ou limitee

Une transformation totale consomme entierement le reactif limitant. Une transformation limitee atteint un etat d'equilibre avant consommation totale.

| Type | Signe dans un exercice | Exemple |
|---|---|---|
| Totale | fleche simple $\\rightarrow$, titrage, combustion | reaction acide-base support d'un titrage |
| Limitee | double fleche $\\rightleftharpoons$, constante $K$ | acide faible dans l'eau |
| Equilibre | concentrations finales non nulles des reactifs et produits | esterification, acide ethanoique |

Attention : une reaction peut etre totale mais lente. Totale ne signifie pas rapide.

## 9. Quotient reactionnel : methode approfondie

Pour etudier un equilibre :

1. Ecrire l'equation.
2. Ecrire $Q_r$.
3. Calculer $Q_{r,i}$ avec l'etat initial.
4. Comparer a $K$.
5. Dire le sens d'evolution.

### Exemple

Reaction :

$$Fe^{3+}+SCN^-\\rightleftharpoons FeSCN^{2+}$$

Constante :

$$K=1,0\\times10^2$$

Etat initial :

$$[Fe^{3+}]=1,0\\times10^{-2}\\,mol.L^{-1}$$

$$[SCN^-]=1,0\\times10^{-2}\\,mol.L^{-1}$$

$$[FeSCN^{2+}]=1,0\\times10^{-4}\\,mol.L^{-1}$$

Quotient :

$$Q_r=\\frac{[FeSCN^{2+}]}{[Fe^{3+}][SCN^-]}$$

$$Q_r=\\frac{1,0\\times10^{-4}}{(1,0\\times10^{-2})(1,0\\times10^{-2})}=1,0$$

Comme :

$$Q_r<K$$

le systeme evolue dans le sens direct : formation de $FeSCN^{2+}$.

## 10. Oxydoreduction : methode complete

### 10.1. Reconnaitre oxydant et reducteur

Un oxydant gagne des electrons. Un reducteur perd des electrons.

Phrase a retenir :

> Oxydant capte, reducteur cede.

Exemple :

$$Cu^{2+}+2e^-\\rightarrow Cu$$

$Cu^{2+}$ capte des electrons : c'est l'oxydant.

$$Zn\\rightarrow Zn^{2+}+2e^-$$

$Zn$ cede des electrons : c'est le reducteur.

Equation globale :

$$Cu^{2+}+Zn\\rightarrow Cu+Zn^{2+}$$

### 10.2. Equilibrer une demi-equation en milieu acide

Exemple :

$$Cr_2O_7^{2-}\\rightarrow Cr^{3+}$$

1. Equilibrer Cr :

$$Cr_2O_7^{2-}\\rightarrow 2Cr^{3+}$$

2. Equilibrer O avec $H_2O$ :

$$Cr_2O_7^{2-}\\rightarrow 2Cr^{3+}+7H_2O$$

3. Equilibrer H avec $H^+$ :

$$Cr_2O_7^{2-}+14H^+\\rightarrow 2Cr^{3+}+7H_2O$$

4. Equilibrer les charges avec $e^-$.

A gauche : $-2+14=+12$.

A droite : $2\\times(+3)=+6$.

Il faut ajouter $6e^-$ a gauche :

$$Cr_2O_7^{2-}+14H^+ +6e^-\\rightarrow 2Cr^{3+}+7H_2O$$

## 11. Experiences classiques

### Experience 1 : transformation totale avec reactif limitant

Objectif : mettre en evidence un reactif limitant par une reaction produisant un gaz.

Exemple : acide chlorhydrique et carbonate de calcium.

$$CaCO_3 + 2H^+ \\rightarrow Ca^{2+}+CO_2+H_2O$$

Protocole :

1. Introduire une masse connue de $CaCO_3$.
2. Ajouter un volume connu d'acide.
3. Mesurer le volume de $CO_2$ produit.
4. Comparer au volume maximal prevu par l'avancement.

Competences :

- identifier le reactif limitant ;
- calculer $x_{max}$ ;
- relier quantite de matiere et volume de gaz si le volume molaire est donne.

### Experience 2 : suivi d'une transformation par conductimetrie

Objectif : suivre l'evolution d'une reaction ionique.

Principe : la conductivite depend des ions presents en solution. Si une reaction consomme ou produit des ions, la conductivite varie.

Exemple : titrage conductimetrique.

Au voisinage de l'equivalence, la pente de la courbe change car les ions dominants changent.

Competences :

- lire une rupture de pente ;
- relier la courbe a la composition ionique ;
- determiner un volume equivalent.

### Experience 3 : mise en evidence d'un equilibre chimique

On considere :

$$Fe^{3+}+SCN^-\\rightleftharpoons FeSCN^{2+}$$

L'espece $FeSCN^{2+}$ est rouge. Si on ajoute $Fe^{3+}$, la couleur rouge s'intensifie : le systeme evolue dans le sens qui consomme une partie de l'espece ajoutee.

Competence : raisonner qualitativement sur le deplacement d'un equilibre.

## 12. Exercices progressifs

### Exercice 1 : tableau d'avancement avec coefficients

On fait reagir $0,30\\,mol$ de $H_2$ avec $0,20\\,mol$ de $O_2$ selon :

$$2H_2+O_2\\rightarrow2H_2O$$

1. Faire le tableau d'avancement.
2. Determiner le reactif limitant.
3. Calculer la quantite finale d'eau.

Correction :

$$x_{max,H_2}=\\frac{0,30}{2}=0,15\\,mol$$

$$x_{max,O_2}=\\frac{0,20}{1}=0,20\\,mol$$

$H_2$ est limitant.

$$n_f(H_2O)=2x_{max}=0,30\\,mol$$

### Exercice 2 : masse de produit forme

On realise la reaction :

$$Mg + 2H^+ \\rightarrow Mg^{2+}+H_2$$

On introduit $m=0,486\\,g$ de magnesium. On suppose les ions $H^+$ en exces. Donnee : $M(Mg)=24,3\\,g.mol^{-1}$.

1. Calculer $n_0(Mg)$.
2. Determiner $n(H_2)$ forme.
3. Si le volume molaire vaut $V_m=24,0\\,L.mol^{-1}$, calculer le volume de $H_2$.

Correction :

$$n_0(Mg)=\\frac{0,486}{24,3}=2,00\\times10^{-2}\\,mol$$

Les coefficients entre $Mg$ et $H_2$ sont 1:1, donc :

$$n(H_2)=2,00\\times10^{-2}\\,mol$$

$$V(H_2)=nV_m=0,0200\\times24,0=0,480\\,L$$

### Exercice 3 : quotient reactionnel

Pour la reaction :

$$A+B\\rightleftharpoons C$$

on donne :

$$K=50$$

Etat initial :

$$[A]=0,10\\,mol.L^{-1},\\quad [B]=0,20\\,mol.L^{-1},\\quad [C]=0,50\\,mol.L^{-1}$$

1. Ecrire $Q_r$.
2. Calculer $Q_r$.
3. Prevoir le sens d'evolution.

Correction :

$$Q_r=\\frac{[C]}{[A][B]}$$

$$Q_r=\\frac{0,50}{0,10\\times0,20}=25$$

Comme $Q_r<K$, evolution dans le sens direct.

### Exercice 4 : oxydoreduction plus difficile

On considere les couples $MnO_4^-/Mn^{2+}$ et $Fe^{3+}/Fe^{2+}$ en milieu acide.

Demi-equations :

$$MnO_4^-+8H^+ +5e^-\\rightarrow Mn^{2+}+4H_2O$$

$$Fe^{2+}\\rightarrow Fe^{3+}+e^-$$

1. Multiplier la demi-equation du fer pour echanger le meme nombre d'electrons.
2. Ecrire l'equation globale.
3. Identifier oxydant et reducteur.

Correction :

On multiplie la demi-equation du fer par 5 :

$$5Fe^{2+}\\rightarrow5Fe^{3+}+5e^-$$

Equation globale :

$$MnO_4^-+8H^+ +5Fe^{2+}\\rightarrow Mn^{2+}+4H_2O+5Fe^{3+}$$

Oxydant : $MnO_4^-$. Reducteur : $Fe^{2+}$.

### Exercice 5 : experience et exploitation

On suit la reaction entre le magnesium et l'acide chlorhydrique en mesurant le volume de gaz $H_2$ produit. On obtient :

| $t$ (s) | 0 | 20 | 40 | 60 | 90 | 120 |
|---:|---:|---:|---:|---:|---:|---:|
| $V(H_2)$ (mL) | 0 | 38 | 62 | 76 | 86 | 90 |

1. Decrire l'evolution de la vitesse de reaction.
2. Estimer le volume final.
3. Proposer deux methodes pour accelerer la reaction.
4. Expliquer pourquoi la courbe tend vers un plateau.

Correction attendue :

- La vitesse est plus grande au debut puis diminue.
- Le volume final est proche de $90\\,mL$.
- On peut augmenter la temperature, augmenter la concentration en acide, ou augmenter la surface de magnesium.
- Le plateau apparait lorsqu'un reactif limitant est consomme ou que la transformation est terminee.

## 13. Probleme type bac

On melange $V=50,0\\,mL$ d'une solution de nitrate d'argent contenant $Ag^+$ a $C=0,200\\,mol.L^{-1}$ avec $V'=40,0\\,mL$ d'une solution de chlorure de sodium contenant $Cl^-$ a $C'=0,300\\,mol.L^{-1}$.

La reaction de precipitation est :

$$Ag^+ + Cl^- \\rightarrow AgCl(s)$$

Donnee : $M(AgCl)=143,3\\,g.mol^{-1}$.

1. Calculer les quantites initiales de $Ag^+$ et $Cl^-$.
2. Determiner le reactif limitant.
3. Calculer la quantite de precipite $AgCl$ formee.
4. Calculer la masse de precipite.
5. Dire quels ions restent en solution apres reaction.

Correction :

$$n(Ag^+)=CV=0,200\\times50,0\\times10^{-3}=1,00\\times10^{-2}\\,mol$$

$$n(Cl^-)=C'V'=0,300\\times40,0\\times10^{-3}=1,20\\times10^{-2}\\,mol$$

Les coefficients sont 1:1, donc $Ag^+$ est limitant.

$$n(AgCl)=1,00\\times10^{-2}\\,mol$$

$$m(AgCl)=nM=1,00\\times10^{-2}\\times143,3=1,43\\,g$$

Il reste :

$$n_f(Cl^-)=1,20\\times10^{-2}-1,00\\times10^{-2}=2,0\\times10^{-3}\\,mol$$

Les ions $Na^+$ et $NO_3^-$ sont spectateurs.

## 14. Routine de travail de 4h pour le 24 mai apres-midi

| Temps | Travail |
|---|---|
| 30 min | Revoir avancement, reactif limitant, transformation totale/limitee |
| 40 min | Faire exercices 1 et 2 |
| 35 min | Revoir quotient reactionnel et equilibre |
| 35 min | Faire exercice 3 |
| 40 min | Revoir oxydoreduction et faire exercice 4 |
| 55 min | Faire le probleme type bac sur precipitation |
| 25 min | Ecrire une fiche erreurs : coefficients, volumes, unites, reactif limitant |
