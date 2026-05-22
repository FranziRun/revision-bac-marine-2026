---
matiere: physique-chimie
theme: mouvement et interactions
notions: [vecteurs, lois de Newton, champ gravitationnel, energie mecanique, quantite de mouvement]
duree_conseillee: 8h
priorite: haute
type: cours-exercices
source_programme: https://eduscol.education.fr/document/22669/download
---

# Mouvement et interactions

## 1. Decrire un mouvement

Un mouvement depend du referentiel. Au bac, il faut toujours preciser le systeme et le referentiel si l'exercice le demande.

Grandeurs vectorielles :

$$\\vec{v} = \\frac{d\\vec{OM}}{dt}$$

$$\\vec{a} = \\frac{d\\vec{v}}{dt}$$

Pour un mouvement rectiligne uniformement accelere :

$$v(t)=v_0+at$$

$$x(t)=x_0+v_0t+\\frac{1}{2}at^2$$

Conditions : acceleration constante, mouvement sur un axe.

## 2. Lois de Newton

### Premiere loi : inertie

Si les forces qui s'exercent sur un systeme se compensent, le centre de masse est immobile ou en mouvement rectiligne uniforme.

$$\\sum \\vec{F}_{ext} = \\vec{0} \\Rightarrow \\vec{v_G}=constante$$

### Deuxieme loi : relation fondamentale

Dans un referentiel galileen :

$$\\sum \\vec{F}_{ext} = m\\vec{a_G}$$

Cette relation est vectorielle : il faut projeter sur des axes.

### Troisieme loi : action-reaction

Si A agit sur B, alors B agit sur A avec une force opposee :

$$\\vec{F}_{A/B} = -\\vec{F}_{B/A}$$

## 3. Forces usuelles

| Force | Expression | Direction |
|---|---|---|
| Poids | $\\vec{P}=m\\vec{g}$ | verticale vers le bas |
| Gravitation | $F=G\\frac{m_A m_B}{r^2}$ | attractive |
| Tension fil | $\\vec{T}$ | selon le fil |
| Reaction support | $\\vec{R}$ | souvent normale au support |
| Frottement | $\\vec{f}$ | oppose au mouvement relatif |
| Force electrique | $\\vec{F}=q\\vec{E}$ | selon signe de $q$ |

## 4. Energie mecanique

Energie cinetique :

$$E_c=\\frac{1}{2}mv^2$$

Energie potentielle de pesanteur :

$$E_p=mgz$$

Energie mecanique :

$$E_m=E_c+E_p$$

Si les frottements sont negligeables et seules des forces conservatives travaillent :

$$E_m = constante$$

Avec frottements, l'energie mecanique diminue et se transforme souvent en energie thermique.

## 5. Methode : probleme de chute ou projectile

1. Systeme : objet.
2. Referentiel : terrestre suppose galileen.
3. Bilan des forces : souvent le poids seul si frottements negliges.
4. Deuxieme loi de Newton : $m\\vec{a}=m\\vec{g}$ donc $\\vec{a}=\\vec{g}$.
5. Projection sur les axes.
6. Integration ou utilisation des equations horaires.

## 6. Schema conceptuel

```mermaid
flowchart TD
  A[Systeme + referentiel] --> B[Bilan des forces]
  B --> C[Somme vectorielle]
  C --> D[Newton : somme F = m a]
  D --> E[Projection sur axes]
  E --> F[Equations horaires]
  F --> G[Grandeur demandee]
```

## 7. Exercices

### Exercice 1 : force et acceleration

Un palet de masse $m=0,50\\,kg$ subit une force horizontale constante $F=2,0\\,N$. Les frottements sont negliges.

1. Calculer l'acceleration.
2. Calculer la vitesse apres $3,0\\,s$ si le palet part du repos.

Correction courte :

$$a=\\frac{F}{m}=4,0\\,m.s^{-2}$$

$$v=at=12\\,m.s^{-1}$$

### Exercice 2 : conservation de l'energie

Un objet de masse $m=0,20\\,kg$ est lache sans vitesse d'une hauteur $h=1,25\\,m$. Frottements negliges.

1. Ecrire la conservation de l'energie.
2. Determiner la vitesse juste avant le sol.

Correction courte :

$$mgh=\\frac{1}{2}mv^2$$

$$v=\\sqrt{2gh}\\approx 4,95\\,m.s^{-1}$$

### Exercice 3 : analyse qualitative

Une balle lancee vers le haut ralentit, s'arrete instantanement, puis redescend.

1. Donner la direction de l'acceleration pendant la montee.
2. Expliquer pourquoi la vitesse peut etre nulle alors que l'acceleration ne l'est pas.

Point de verification : acceleration toujours vers le bas si seul le poids agit.
