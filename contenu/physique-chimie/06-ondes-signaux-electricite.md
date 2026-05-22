---
matiere: physique-chimie
theme: ondes, signaux, optique et electricite
notions: [ondes periodiques, diffraction, interferences, effet Doppler, lentilles, photons, circuit RC, capteurs]
duree_conseillee: 8h
priorite: haute
type: cours-exercices
source_programme: https://eduscol.education.fr/document/22669/download
---

# Ondes, signaux, optique et electricite

## 1. Ondes periodiques

Une onde transporte de l'energie sans transport global de matiere.

Grandeurs :

- periode $T$ en s ;
- frequence $f$ en Hz ;
- longueur d'onde $\\lambda$ en m ;
- celerite $v$ en m.s$^{-1}$.

Relations :

$$f = \\frac{1}{T}$$

$$v = \\lambda f = \\frac{\\lambda}{T}$$

## 2. Diffraction

La diffraction est l'etalement d'une onde lorsqu'elle rencontre une ouverture ou un obstacle de taille comparable a la longueur d'onde.

Pour une fente de largeur $a$ :

$$\\theta \\approx \\frac{\\lambda}{a}$$

Conditions : petits angles, $\\theta$ en radians.

Si $a$ diminue, la diffraction augmente.

## 3. Interferences

Deux ondes coherentes peuvent se superposer.

- Interference constructive : amplitudes qui s'ajoutent.
- Interference destructive : amplitudes qui se compensent.

Difference de marche :

$$\\delta = k\\lambda \\quad \\text{constructive}$$

$$\\delta = \\left(k+\\frac{1}{2}\\right)\\lambda \\quad \\text{destructive}$$

## 4. Effet Doppler

L'effet Doppler est la modification de la frequence percue lorsqu'il y a mouvement relatif entre source et recepteur.

Exemples :

- sirene plus aigue quand l'ambulance approche ;
- mesure de vitesse par radar ;
- decalage spectral en astrophysique.

Idee : si la source se rapproche, les fronts d'onde sont recus plus frequemment ; si elle s'eloigne, moins frequemment.

## 5. Optique et photons

Energie d'un photon :

$$E = h\\nu = \\frac{hc}{\\lambda}$$

avec $h=6,63\\times10^{-34}\\,J.s$.

Plus la longueur d'onde est petite, plus l'energie du photon est grande.

Lentille mince convergente :

$$\\frac{1}{f'} = \\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}}$$

Grandissement :

$$\\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}$$

Attention aux signes avec les distances algebriques.

## 6. Electricite : dipoles et circuit RC

Loi d'Ohm :

$$U = RI$$

Puissance electrique :

$$P = UI$$

Condensateur :

$$q = Cu_C$$

Energie stockee :

$$E = \\frac{1}{2}Cu_C^2$$

Dans un circuit RC en charge, la constante de temps est :

$$\\tau = RC$$

Ordre de grandeur : apres environ $5\\tau$, le condensateur est presque totalement charge ou decharge.

```mermaid
flowchart LR
  A[Generateur] --> B[Resistance R]
  B --> C[Condensateur C]
  C --> A
  B -. tau = R C .-> C
```

## 7. Capteurs

Un capteur convertit une grandeur physique en signal exploitable.

Exemples :

| Capteur | Grandeur mesuree | Signal |
|---|---|---|
| Thermistance | temperature | resistance variable |
| Photodiode | luminosite | courant/tension |
| Microphone | pression acoustique | tension variable |
| Accelerometre | acceleration | signal numerique ou analogique |

Il faut savoir exploiter une courbe d'etalonnage : lire une valeur, interpoler, commenter la sensibilite.

## 8. Exercices

### Exercice 1 : onde sonore

Une onde sonore de frequence $f=440\\,Hz$ se propage dans l'air a $v=340\\,m.s^{-1}$.

1. Calculer sa periode.
2. Calculer sa longueur d'onde.

Correction courte :

$$T=\\frac{1}{440}=2,27\\times10^{-3}\\,s$$

$$\\lambda=\\frac{v}{f}=0,773\\,m$$

### Exercice 2 : diffraction

Un laser de longueur d'onde $\\lambda=650\\,nm$ traverse une fente de largeur $a=0,20\\,mm$.

1. Convertir les grandeurs en SI.
2. Estimer l'angle de diffraction.

Point de verification :

$$\\theta \\approx \\frac{650\\times10^{-9}}{2,0\\times10^{-4}}=3,25\\times10^{-3}\\,rad$$

### Exercice 3 : circuit RC

Un condensateur $C=100\\,\\mu F$ est associe a une resistance $R=10\\,k\\Omega$.

1. Calculer la constante de temps.
2. Estimer la duree au bout de laquelle la charge est quasiment terminee.

Correction courte :

$$\\tau=RC=10^4\\times100\\times10^{-6}=1,0\\,s$$

Charge presque terminee vers $5\\tau$, donc environ $5,0\\,s$.
