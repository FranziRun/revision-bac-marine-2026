---
matiere: physique-chimie
theme: energie, conversions, transferts et fluides
notions: [premier principe, transfert thermique, capacite thermique, gaz parfait, fluides, Bernoulli]
duree_conseillee: 8h
priorite: haute
type: cours-exercices
source_programme: https://eduscol.education.fr/document/22669/download
---

# Energie, thermodynamique et fluides

## 1. Energie et puissance

L'energie mesure la capacite a produire un changement. La puissance mesure la rapidite d'un transfert.

$$P = \\frac{E}{\\Delta t}$$

Unite : $1\\,W = 1\\,J.s^{-1}$.

Energie electrique recue ou fournie par un dipole :

$$E = P\\Delta t = U I \\Delta t$$

Conditions : tension et intensite constantes pendant $\\Delta t$.

## 2. Transferts thermiques

Lorsqu'un corps de masse $m$ et de capacite thermique massique $c$ change de temperature :

$$Q = mc\\Delta T$$

avec $Q$ en joules, $m$ en kg, $c$ en J.kg$^{-1}$.K$^{-1}$, $\\Delta T$ en K ou en $^{\\circ}C$ pour une difference.

Si $Q>0$, le systeme recoit de l'energie thermique. Si $Q<0$, il en cede.

## 3. Premier principe simplifie

Variation d'energie interne :

$$\\Delta U = W + Q$$

- $W$ : travail recu par le systeme.
- $Q$ : transfert thermique recu.

Le signe est essentiel : on se place toujours du point de vue du systeme.

## 4. Gaz parfait

Modele :

$$PV = nRT$$

avec :

- $P$ en Pa ;
- $V$ en m$^3$ ;
- $n$ en mol ;
- $T$ en K ;
- $R=8,314\\,J.mol^{-1}.K^{-1}$.

Le modele est pertinent pour un gaz dilue, loin de la liquefaction.

## 5. Fluides

Debit volumique :

$$D_v = \\frac{V}{\\Delta t}$$

Pour un ecoulement incompressible dans une conduite :

$$D_v = S v$$

Si la section diminue, la vitesse augmente.

Relation de Bernoulli dans un cas ideal :

$$P + \\frac{1}{2}\\rho v^2 + \\rho g z = constante$$

Conditions : fluide incompressible, ecoulement stationnaire, pas de pertes significatives.

## 6. Phenomenes a expliquer

### Pourquoi un liquide chauffe-t-il plus ou moins vite ?

Pour une meme energie recue, l'elevation de temperature depend de $m$ et de $c$ :

$$\\Delta T = \\frac{Q}{mc}$$

Une grande masse ou une grande capacite thermique rend l'echauffement plus lent.

### Pourquoi la pression diminue-t-elle quand la vitesse augmente ?

Dans Bernoulli, si l'altitude reste constante, une augmentation de $\\frac{1}{2}\\rho v^2$ peut s'accompagner d'une diminution de $P$. C'est une conversion entre energie de pression et energie cinetique du fluide.

## 7. Exercices

### Exercice 1 : chauffage de l'eau

On chauffe $m=0,500\\,kg$ d'eau de $20,0^{\\circ}C$ a $60,0^{\\circ}C$. On prend $c=4180\\,J.kg^{-1}.K^{-1}$.

1. Calculer l'energie thermique recue par l'eau.
2. Si la puissance utile est $P=800\\,W$, estimer la duree.

Correction courte :

$$Q=mc\\Delta T=0,500\\times4180\\times40,0=8,36\\times10^4\\,J$$

$$\\Delta t=\\frac{Q}{P}\\approx105\\,s$$

### Exercice 2 : gaz parfait

Un gaz occupe $V=2,0\\,L$ a $T=300\\,K$ sous $P=1,0\\times10^5\\,Pa$.

1. Convertir le volume.
2. Calculer la quantite de matiere.

Point de verification :

$$n=\\frac{PV}{RT}\\approx8,0\\times10^{-2}\\,mol$$

### Exercice 3 : debit

De l'eau circule dans un tuyau de section $S=2,0\\times10^{-4}\\,m^2$ a la vitesse $v=1,5\\,m.s^{-1}$.

1. Calculer le debit volumique.
2. Convertir en L.s$^{-1}$.

Point de verification : $D_v=3,0\\times10^{-4}\\,m^3.s^{-1}=0,30\\,L.s^{-1}$.
