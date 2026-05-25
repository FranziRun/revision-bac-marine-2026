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

## 9. Cours approfondi : ondes et signaux

Une onde transporte une perturbation et de l'energie, mais pas de matiere de facon globale. Cette phrase est importante : dans une vague, l'eau oscille localement ; elle n'avance pas avec la vague sur toute la distance.

### Grandeurs et unites

| Grandeur | Symbole | Unite | Sens |
|---|---|---|---|
| Periode | $T$ | s | duree d'un motif temporel |
| Frequence | $f$ | Hz | nombre de periodes par seconde |
| Longueur d'onde | $\\lambda$ | m | distance d'un motif spatial |
| Celerite | $v$ | m.s$^{-1}$ | vitesse de propagation |

Relations :

$$f=\\frac{1}{T}$$

$$v=\\lambda f$$

Attention : $v$ depend du milieu pour une onde mecanique ; la frequence est imposee par la source.

## 10. Diffraction et interferences : savoir expliquer

La diffraction devient importante lorsque l'ouverture ou l'obstacle a une dimension du meme ordre que la longueur d'onde. Pour une fente :

$$\\theta\\approx\\frac{\\lambda}{a}$$

Si $a$ diminue, $\\theta$ augmente. Si $\\lambda$ augmente, $\\theta$ augmente.

Pour exploiter une tache centrale sur un ecran :

$$\\theta\\approx\\frac{L}{2D}$$

donc :

$$\\lambda\\approx a\\frac{L}{2D}$$

Les interferences exigent deux sources coherentes : meme frequence et dephasage stable. Les conditions de difference de marche sont :

$$\\delta=k\\lambda\\quad \\text{constructive}$$

$$\\delta=\\left(k+\\frac12\\right)\\lambda\\quad \\text{destructive}$$

## 11. Optique : lentilles et signes

La relation de conjugaison avec distances algebriques est :

$$\\frac{1}{f'}=\\frac{1}{\\overline{OA'}}-\\frac{1}{\\overline{OA}}$$

Dans les exercices, il faut souvent :

1. choisir le sens positif de propagation de la lumiere ;
2. affecter les signes aux distances ;
3. calculer $\\overline{OA'}$ ;
4. commenter la nature de l'image : reelle/virtuelle, droite/renversee, agrandie/reduite.

Le grandissement :

$$\\gamma=\\frac{\\overline{A'B'}}{\\overline{AB}}=\\frac{\\overline{OA'}}{\\overline{OA}}$$

Si $\\gamma<0$, l'image est renversee. Si $|\\gamma|>1$, elle est agrandie.

## 12. Electricite et capteurs : modele RC

Pour un circuit RC, la constante de temps :

$$\\tau=RC$$

avec $R$ en ohms et $C$ en farads. Le farad est une grande unite : convertir soigneusement $\\mu F$ en $F$.

En charge :

$$u_C(\\tau)\\approx0,63E$$

En decharge :

$$u_C(\\tau)\\approx0,37U_0$$

Apres $5\\tau$, on considere l'evolution quasiment terminee.

Capteur : il faut savoir exploiter une courbe d'etalonnage. Si une thermistance donne une tension $U$ reliee a la temperature $T$ par :

$$U=aT+b$$

alors :

$$T=\\frac{U-b}{a}$$

## 13. Exercices premium

### Exercice 4 : diffraction experimentale

Un laser rouge traverse une fente de largeur $a=0,10\\,mm$. La distance fente-ecran est $D=1,80\\,m$. La tache centrale mesure $L=2,34\\,cm$.

1. Donner la relation entre $\\theta$, $L$ et $D$.
2. Calculer $\\lambda$.
3. Comment evolue $L$ si on remplace la fente par une fente deux fois plus large ?

Correction :

$$\\lambda\\approx a\\frac{L}{2D}$$

$$\\lambda\\approx1,0\\times10^{-4}\\times\\frac{2,34\\times10^{-2}}{3,60}=6,5\\times10^{-7}\\,m$$

Si $a$ double, $\\theta$ et $L$ diminuent environ d'un facteur 2.

### Exercice 5 : photon

Un photon violet a une longueur d'onde $\\lambda=405\\,nm$.

1. Calculer son energie en joules.
2. Convertir en electronvolt avec $1\\,eV=1,60\\times10^{-19}\\,J$.
3. Comparer qualitativement a un photon rouge de $650\\,nm$.

Points de verification : $E\\approx4,91\\times10^{-19}\\,J\\approx3,07\\,eV$ ; le photon violet est plus energetique.

### Exercice 6 : lentille convergente

Une lentille convergente a une distance focale $f'=10,0\\,cm$. Un objet est place a $20,0\\,cm$ avant la lentille. On prend $\\overline{OA}=-20,0\\,cm$.

1. Utiliser la relation de conjugaison.
2. Determiner $\\overline{OA'}$.
3. Calculer le grandissement.

Correction :

$$\\frac{1}{10,0}=\\frac{1}{\\overline{OA'}}-\\frac{1}{-20,0}$$

$$\\frac{1}{\\overline{OA'}}=0,100-0,050=0,050$$

donc $\\overline{OA'}=20,0\\,cm$ et $\\gamma=-1$. Image reelle, renversee, de meme taille.

### Exercice 7 : circuit RC et mesure experimentale

Un circuit RC est alimente par $E=5,0\\,V$. On lit sur la courbe de charge que $u_C=3,15\\,V$ a $t=0,82\\,s$.

1. Justifier que $t$ est proche de $\\tau$.
2. Si $C=220\\,\\mu F$, calculer $R$.
3. Estimer le temps de charge quasi complete.

Points de verification : $0,63E=3,15\\,V$, donc $\\tau=0,82\\,s$ ; $R=\\frac{\\tau}{C}\\approx3,7\\,k\\Omega$ ; $5\\tau\\approx4,1\\,s$.

## 14. Experience : mesurer une longueur d'onde par diffraction

Protocole :

1. Placer le laser face a une fente de largeur connue.
2. Mettre un ecran a distance $D$ mesuree.
3. Mesurer la largeur $L$ de la tache centrale.
4. Utiliser $\\lambda\\approx a\\frac{L}{2D}$.
5. Comparer a la valeur indiquee par le fabricant.

Sources d'incertitude :

- mesure de $L$ si les bords de tache sont flous ;
- alignement laser/fente/ecran ;
- distance $D$ ;
- largeur reelle de la fente.

## 15. Routine de 4h pour le samedi 6 juin matin

| Temps | Travail | Livrable |
|---:|---|---|
| 30 min | Ondes : $T$, $f$, $\\lambda$, $v$ | 8 conversions |
| 45 min | Diffraction/interferences | 2 exercices |
| 40 min | Photon et lentille | 2 calculs propres |
| 40 min | Circuit RC et capteurs | 2 exploitations graphiques |
| 55 min | Exercices 4 a 7 | Corrections annotees |
| 30 min | Experience diffraction | Protocole + incertitudes |

## 16. Questions de synthese

1. Pourquoi une onde sonore ne se propage-t-elle pas dans le vide ?
2. Pourquoi la frequence d'une onde ne change-t-elle pas quand elle change de milieu ?
3. Pourquoi la diffraction augmente-t-elle quand la fente se retrecit ?
4. Comment reconnaitre une interference destructive ?
5. Pourquoi un photon violet est-il plus energetique qu'un photon rouge ?
6. Que represente physiquement la constante de temps d'un circuit RC ?

Reponses attendues :

- Une onde sonore est mecanique : elle exige un milieu materiel.
- La frequence est imposee par la source ; la longueur d'onde s'adapte a la celerite.
- La relation $\\theta\\approx\\lambda/a$ montre que $\\theta$ augmente quand $a$ diminue.
- La difference de marche vaut un demi-multiple impair de la longueur d'onde.
- Sa longueur d'onde est plus petite, donc $E=hc/\\lambda$ est plus grande.
- $\\tau$ donne l'ordre de grandeur de la duree d'evolution du condensateur.

### Mini-exercice capteur

Un capteur de temperature suit la loi $U=0,020T+0,50$ avec $U$ en V et $T$ en degres Celsius. On mesure $U=1,10\\,V$.

1. Calculer $T$.
2. Donner la sensibilite du capteur.
3. Dire ce que signifie une sensibilite plus grande.

Correction :

$$T=\\frac{U-0,50}{0,020}=30^\\circ C$$

La sensibilite vaut $0,020\\,V.^\\circ C^{-1}$ ; plus elle est grande, plus le signal varie fortement pour une meme variation de temperature.

## 17. Approfondissement : effet Doppler quantitatif simple

L'effet Doppler correspond a une variation de frequence percue lorsque la source et le recepteur sont en mouvement relatif. Au bac, on peut surtout demander une interpretation qualitative ou l'exploitation d'une relation fournie.

Pour une source qui se rapproche, la frequence recue est plus grande que la frequence emise. Pour une source qui s'eloigne, elle est plus petite.

Applications :

- radar routier ;
- echographie Doppler ;
- astrophysique avec decalage spectral ;
- mesure de vitesse par ultrasons.

### Exercice avance 8 : radar ultrason

Un emetteur envoie des ultrasons de frequence $f=40,0\,kHz$. L'echo recu presente une frequence legerement plus grande.

1. L'obstacle se rapproche-t-il ou s'eloigne-t-il ?
2. Pourquoi la frequence augmente-t-elle ?
3. Quelle autre information faudrait-il pour calculer une vitesse ?

Reponses : il se rapproche ; les fronts d'onde sont rencontres plus frequemment ; il faudrait une relation Doppler ou un etalonnage reliant decalage de frequence et vitesse.

## 18. Interferences lumineuses : interfrange

Dans un dispositif a deux fentes, on peut observer des franges brillantes et sombres. L'interfrange $i$ est la distance entre deux franges brillantes consecutives.

Une relation classique, lorsque l'ecran est loin des fentes, est :

$$i=\frac{\lambda D}{b}$$

avec :

- $\lambda$ longueur d'onde ;
- $D$ distance fentes-ecran ;
- $b$ distance entre les deux fentes.

### Exercice avance 9 : interfrange

On observe des interferences avec un laser de longueur d'onde $\lambda=632\,nm$. La distance fentes-ecran vaut $D=2,00\,m$ et l'ecart entre les fentes vaut $b=0,40\,mm$.

1. Calculer l'interfrange.
2. Dire comment evolue $i$ si on eloigne l'ecran.
3. Dire comment evolue $i$ si on augmente $b$.

Correction :

$$i=\frac{632\times10^{-9}\times2,00}{0,40\times10^{-3}}=3,16\times10^{-3}\,m$$

Donc $i\approx3,2\,mm$. L'interfrange augmente avec $D$ et diminue quand $b$ augmente.

## 19. Circuit RC : equation differentielle

Le circuit RC peut etre relie a une equation differentielle. En charge, la tension $u_C$ verifie une equation du type :

$$\frac{du_C}{dt}+\frac{1}{RC}u_C=\frac{E}{RC}$$

La solution tend vers $E$. La constante $\tau=RC$ fixe la rapidite d'evolution.

Il n'est pas necessaire de resoudre cette equation a chaque exercice, mais la connaitre aide a comprendre pourquoi la charge est progressive et non instantanee.

### Exercice avance 10 : lecture de modele

On donne :

$$u_C(t)=E\left(1-e^{-t/\tau}\right)$$

1. Verifier que $u_C(0)=0$.
2. Determiner la limite de $u_C(t)$ quand $t$ devient tres grand.
3. Retrouver $u_C(\tau)\approx0,63E$.

Correction :

$$u_C(0)=E(1-1)=0$$

Quand $t\to+\infty$, $e^{-t/\tau}\to0$, donc $u_C\to E$.

$$u_C(\tau)=E(1-e^{-1})\approx0,63E$$
