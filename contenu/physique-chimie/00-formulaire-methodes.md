---
matiere: physique-chimie
theme: formulaire et methodes transversales
notions: [unites, incertitudes, modelisation, resolution]
duree_conseillee: 4h
priorite: haute
type: formulaire
source_programme: https://eduscol.education.fr/document/22669/download
---

# Formulaire et methodes transversales

## 1. Reflexes de resolution

Pour chaque exercice :

1. Identifier le systeme et le phenomene.
2. Lister les donnees avec leurs unites.
3. Choisir le modele : reaction totale/equilibre, mouvement rectiligne, gaz parfait, onde periodique, circuit RC...
4. Ecrire la relation litterale avant de remplacer.
5. Verifier l'homogeneite des unites.
6. Conclure avec chiffres significatifs et phrase physique.

## 2. Grandeurs et unites essentielles

| Grandeur | Symbole | Unite SI | Remarque |
|---|---|---|---|
| Quantite de matiere | $n$ | mol | $n = \\frac{m}{M}$ ou $n = C V$ |
| Concentration | $C$ | mol.L$^{-1}$ | convertir parfois en mol.m$^{-3}$ |
| Masse volumique | $\\rho$ | kg.m$^{-3}$ | $\\rho = \\frac{m}{V}$ |
| Vitesse | $v$ | m.s$^{-1}$ | vecteur si direction importante |
| Acceleration | $a$ | m.s$^{-2}$ | derivee de la vitesse |
| Force | $F$ | N | $1\\,N = 1\\,kg.m.s^{-2}$ |
| Energie | $E$ | J | mecanique, thermique, electrique |
| Puissance | $P$ | W | $P = \\frac{E}{\\Delta t}$ |
| Tension | $U$ | V | difference de potentiel |
| Intensite | $I$ | A | debit de charges |
| Longueur d'onde | $\\lambda$ | m | onde periodique |
| Frequence | $f$ | Hz | $T = \\frac{1}{f}$ |

## 3. Conversions a maitriser

- $1\\,L = 10^{-3}\\,m^3$
- $1\\,mL = 10^{-3}\\,L$
- $1\\,g = 10^{-3}\\,kg$
- $1\\,cm = 10^{-2}\\,m$
- $1\\,eV = 1,60 \\times 10^{-19}\\,J$
- Temperature : $T(K) = \\theta(^{\\circ}C) + 273,15$

## 4. Incertitudes et ecriture du resultat

Une mesure doit etre accompagnee d'une incertitude quand l'enonce le demande.

Forme attendue :

$$x = x_{mes} \\pm u(x)$$

L'ecart relatif permet d'evaluer un accord :

$$\\epsilon = \\frac{|x_{exp} - x_{ref}|}{x_{ref}}$$

Si $\\epsilon$ est petit devant l'incertitude relative, l'accord est acceptable.

## 5. Formules transversales

| Domaine | Relation | Conditions |
|---|---|---|
| Quantite de matiere | $n = \\frac{m}{M}$ | espece pure, masse $m$ |
| Solution | $n = C V$ | $V$ en L si $C$ en mol.L$^{-1}$ |
| Dilution | $C_m V_m = C_f V_f$ | conservation de la quantite de solute |
| Energie cinetique | $E_c = \\frac{1}{2}mv^2$ | masse en kg, vitesse en m.s$^{-1}$ |
| Energie potentielle de pesanteur | $E_p = mgz$ | champ uniforme, origine choisie |
| Puissance | $P = \\frac{E}{\\Delta t}$ | transfert pendant $\\Delta t$ |
| Loi d'Ohm | $U = R I$ | conducteur ohmique |
| Capacite thermique | $Q = m c \\Delta T$ | pas de changement d'etat |
| Gaz parfait | $PV = nRT$ | gaz dilue, $T$ en kelvin |
| Onde | $v = \\lambda f$ | onde periodique progressive |

## 6. Erreurs classiques

- Confondre masse $m$ et quantite de matiere $n$.
- Oublier que $V$ doit etre en litre pour $C$ en mol.L$^{-1}$.
- Utiliser une formule sans verifier ses conditions.
- Donner un resultat sans unite.
- Confondre pH et concentration : $pH = -\\log[H_3O^+]$ seulement dans les conditions du modele.
- En mecanique, additionner des forces comme des scalaires alors que ce sont des vecteurs.
- En ondes, confondre frequence, periode et longueur d'onde.

## 7. Methode universelle de resolution : le protocole "S-D-M-F-C"

Pour tout exercice de terminale, Marine doit appliquer la meme discipline.

| Lettre | Etape | Exemple |
|---|---|---|
| S | Systeme | objet, solution, gaz, circuit, onde |
| D | Donnees | grandeurs utiles, unites, conversions |
| M | Modele | Newton, gaz parfait, titrage, onde, RC |
| F | Formule | relation litterale et conditions |
| C | Conclusion | valeur, unite, sens physique/chimique |

### Exemple d'application

Enonce : un objet de masse $m=0,50\\,kg$ tombe d'une hauteur $h=2,0\\,m$ sans frottements. Determiner sa vitesse au sol.

- Systeme : objet.
- Donnees : $m=0,50\\,kg$, $h=2,0\\,m$, $g=9,81\\,m.s^{-2}$.
- Modele : conservation de l'energie mecanique, frottements negliges.
- Formule :

$$mgh = \\frac{1}{2}mv^2$$

donc :

$$v = \\sqrt{2gh}$$

- Conclusion :

$$v = \\sqrt{2\\times9,81\\times2,0} \\approx 6,3\\,m.s^{-1}$$

La masse disparait car, dans ce modele, tous les objets chutent de la meme facon si les frottements sont negliges.

## 8. Homogeneite : verifier une formule

L'homogeneite consiste a verifier que les deux membres d'une relation ont la meme unite. C'est un outil tres efficace pour detecter une erreur.

### Exemple 1 : energie cinetique

$$E_c = \\frac{1}{2}mv^2$$

Unites :

$$kg\\times(m.s^{-1})^2 = kg.m^2.s^{-2} = J$$

La formule est homogene.

### Exemple 2 : puissance

$$P = \\frac{E}{\\Delta t}$$

Unites :

$$\\frac{J}{s}=W$$

### Exemple 3 : gaz parfait

$$PV = nRT$$

A gauche :

$$Pa.m^3 = N.m^{-2}.m^3 = N.m = J$$

A droite :

$$mol\\times J.mol^{-1}.K^{-1}\\times K = J$$

La relation est homogene.

## 9. Chiffres significatifs et ecriture scientifique

Le resultat doit etre coherent avec la precision des donnees.

Exemples :

- $2,0$ a deux chiffres significatifs.
- $0,020$ a deux chiffres significatifs.
- $1,25\\times10^3$ a trois chiffres significatifs.

Regle pratique au bac : donner souvent 2 ou 3 chiffres significatifs, sauf indication contraire.

Mauvais :

$$v=6,264183905\\,m.s^{-1}$$

Meilleur :

$$v=6,3\\,m.s^{-1}$$

ou :

$$v=6,26\\,m.s^{-1}$$

si les donnees sont assez precises.

## 10. Graphiques : pente, aire, modele

### 10.1. Lire une pente

Pour une droite :

$$y = ax + b$$

la pente vaut :

$$a = \\frac{\\Delta y}{\\Delta x}$$

Attention : l'unite de la pente est l'unite de $y$ divisee par l'unite de $x$.

Exemple : si $x=t$ en secondes et $y=v$ en m.s$^{-1}$, alors la pente est en :

$$\\frac{m.s^{-1}}{s}=m.s^{-2}$$

Elle peut representer une acceleration.

### 10.2. Interpréter une aire

Sous une courbe $v(t)$, l'aire represente une distance si la vitesse est positive :

$$d \\approx aire\\ sous\\ la\\ courbe\\ v(t)$$

Unite :

$$m.s^{-1}\\times s = m$$

### 10.3. Reconnaitre un modele

| Forme graphique | Modele possible |
|---|---|
| droite passant par l'origine | proportionnalite |
| droite ne passant pas par l'origine | relation affine |
| courbe qui tend vers une limite | charge RC, evolution vers equilibre |
| droite en semi-log | evolution exponentielle |

## 11. Incertitudes : aller plus loin

### 11.1. Compatibilite avec une valeur de reference

Si une mesure donne :

$$x = x_{mes} \\pm u(x)$$

alors la valeur vraie est probablement dans l'intervalle :

$$[x_{mes}-u(x); x_{mes}+u(x)]$$

Exemple :

$$g = 9,7 \\pm 0,3\\,m.s^{-2}$$

L'intervalle est :

$$[9,4;10,0]$$

La valeur $g=9,81\\,m.s^{-2}$ est compatible.

### 11.2. Ecart relatif

$$\\epsilon = \\frac{|x_{exp}-x_{ref}|}{x_{ref}}\\times100$$

Exemple :

$$x_{exp}=9,7,\\quad x_{ref}=9,81$$

$$\\epsilon = \\frac{|9,7-9,81|}{9,81}\\times100 \\approx 1,1\\%$$

Une erreur relative de 1,1 % est faible pour une experience de lycee.

## 12. Experiences classiques a connaitre

### Experience 1 : mesurer une concentration par titrage

Objectif : determiner une concentration inconnue.

Materiel :

- burette graduee ;
- pipette jaugee ;
- erlenmeyer ;
- solution titrante de concentration connue ;
- indicateur colore, pH-metre ou conductimetre.

Competences :

- reperer l'equivalence ;
- utiliser la relation stoechiometrique ;
- discuter la precision du volume equivalent.

### Experience 2 : mesurer une vitesse par video

Objectif : exploiter un mouvement.

Etapes :

1. Choisir une echelle.
2. Pointer les positions.
3. Mesurer l'intervalle de temps.
4. Calculer des vitesses moyennes.
5. Relier l'evolution a une acceleration.

Formule utile :

$$v_i \\approx \\frac{M_{i-1}M_{i+1}}{2\\Delta t}$$

### Experience 3 : diffraction

Objectif : determiner une longueur d'onde ou une largeur de fente.

Relation :

$$\\theta \\approx \\frac{\\lambda}{a}$$

Avec petits angles :

$$\\theta \\approx \\frac{L}{2D}$$

Donc :

$$\\lambda \\approx a\\frac{L}{2D}$$

### Experience 4 : circuit RC

Objectif : mesurer une constante de temps.

$$\\tau = RC$$

Lors de la charge :

$$u_C(\\tau) \\approx 0,63E$$

Lors de la decharge :

$$u_C(\\tau) \\approx 0,37U_0$$

## 13. Exercices progressifs

### Exercice 1 : conversions rapides

Convertir en unite SI.

1. $25,0\\,mL$
2. $3,2\\,g$
3. $450\\,nm$
4. $2,5\\,k\\Omega$
5. $15\\,min$

Correction :

1. $25,0\\,mL = 2,50\\times10^{-5}\\,m^3$
2. $3,2\\,g = 3,2\\times10^{-3}\\,kg$
3. $450\\,nm = 4,50\\times10^{-7}\\,m$
4. $2,5\\,k\\Omega = 2,5\\times10^3\\,\\Omega$
5. $15\\,min = 900\\,s$

### Exercice 2 : formule, unite, condition

Pour chaque formule, donner son domaine et une condition.

1. $PV=nRT$
2. $Q=mc\\Delta T$
3. $v=\\lambda f$
4. $U=RI$
5. $E_c=\\frac12mv^2$

Correction :

1. Gaz parfait ; $T$ en kelvin, gaz dilue.
2. Transfert thermique ; pas de changement d'etat.
3. Onde periodique ; frequence en Hz, longueur d'onde en m.
4. Electricite ; conducteur ohmique.
5. Mecanique ; masse en kg et vitesse en m.s$^{-1}$.

### Exercice 3 : graphique et pente

On etudie un mobile. La vitesse passe de $2,0\\,m.s^{-1}$ a $8,0\\,m.s^{-1}$ entre $t=1,0\\,s$ et $t=4,0\\,s$.

1. Calculer la pente de la courbe $v(t)$.
2. Que represente cette pente ?

Correction :

$$a = \\frac{8,0-2,0}{4,0-1,0}=2,0\\,m.s^{-2}$$

La pente represente l'acceleration si la courbe vitesse-temps est lineaire.

### Exercice 4 : incertitude

Une experience donne :

$$\\lambda = 640 \\pm 30\\,nm$$

La valeur attendue est $650\\,nm$.

1. L'accord est-il acceptable ?
2. Calculer l'ecart relatif.

Correction :

L'intervalle est $[610;670]\\,nm$, donc $650\\,nm$ est compatible.

$$\\epsilon = \\frac{|640-650|}{650}\\times100 \\approx 1,5\\%$$

### Exercice 5 : probleme mixte plus difficile

Un laser traverse une fente de largeur $a=0,20\\,mm$. La tache centrale observee sur un ecran situe a $D=1,80\\,m$ a pour largeur $L=11,7\\,mm$.

1. Exprimer $\\theta$ en fonction de $L$ et $D$.
2. Calculer $\\lambda$.
3. Comparer a une valeur attendue $\\lambda_{ref}=650\\,nm$.
4. Proposer deux sources d'incertitude.

Correction :

$$\\theta \\approx \\frac{L}{2D}$$

$$\\lambda \\approx a\\theta = a\\frac{L}{2D}$$

Conversions :

$$a=2,0\\times10^{-4}\\,m,\\quad L=1,17\\times10^{-2}\\,m$$

$$\\lambda \\approx 2,0\\times10^{-4}\\times\\frac{1,17\\times10^{-2}}{2\\times1,80}$$

$$\\lambda \\approx 6,5\\times10^{-7}\\,m = 650\\,nm$$

Sources d'incertitude : mesure de $L$, alignement du laser, largeur reelle de la fente, distance $D$.

## 14. Routine de travail de 4h pour le 23 mai apres-midi

| Temps | Travail |
|---|---|
| 30 min | Revoir les grandeurs et conversions |
| 35 min | Faire exercices 1 et 2 |
| 40 min | Travailler homogeneite et chiffres significatifs |
| 45 min | Faire exercices 3 et 4 |
| 50 min | Faire le probleme mixte diffraction |
| 20 min | Ecrire une fiche finale : 10 formules, unites, conditions |

## 15. Dernier reflexe transversal

Avant toute application numerique, Marine doit pouvoir dire : systeme, modele, formule, unites, conclusion. Cette phrase suffit souvent a eviter les erreurs les plus couteuses.
