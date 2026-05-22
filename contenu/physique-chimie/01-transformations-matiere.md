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
