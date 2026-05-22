---
matiere: physique-chimie
theme: capacites experimentales et exploitation de donnees
notions: [incertitudes, titrage, etalonnage, graphiques, ECE, protocoles]
duree_conseillee: 6h
priorite: haute
type: methodes-experimentales
source_programme: https://eduscol.education.fr/document/22669/download
---

# Capacites experimentales et exploitation de donnees

## 1. Ce qu'il faut savoir faire

La physique-chimie du bac ne teste pas seulement des formules. Elle teste la capacite a :

- proposer ou comprendre un protocole ;
- identifier les grandeurs mesurees ;
- exploiter un graphique ;
- discuter une incertitude ;
- relier une observation a un modele.

## 2. Exploiter un graphique

### Lire une pente

Pour une droite $y = ax + b$, la pente vaut :

$$a = \\frac{\\Delta y}{\\Delta x}$$

Toujours donner l'unite de la pente. Exemple : si $y$ est en mol et $x$ en s, la pente est en mol.s$^{-1}$.

### Identifier une relation lineaire

Si un modele prevoit $y = kx$, la representation de $y$ en fonction de $x$ doit donner une droite passant par l'origine. Si elle ne passe pas par l'origine, il faut discuter les incertitudes ou l'existence d'un biais.

## 3. Incertitudes : phrases utiles

Ecriture :

$$x = x_{mes} \\pm u(x)$$

Comparer deux valeurs :

> Les intervalles de confiance se recouvrent : les valeurs sont compatibles.

ou :

> Les intervalles ne se recouvrent pas : l'ecart peut indiquer une erreur de mesure, un biais experimental ou une limite du modele.

Ecart relatif :

$$\\epsilon = \\frac{|x_{exp}-x_{ref}|}{x_{ref}}\\times100$$

## 4. Protocole type : titrage

Objectif : determiner la concentration $C_A$ d'une solution.

Materiel :

- burette graduee ;
- pipette jaugee ;
- becher ou erlenmeyer ;
- agitateur ;
- pH-metre, conductimetre ou indicateur colore.

Points essentiels :

1. Rincer la burette avec la solution titrante.
2. Prelever un volume precis avec une pipette jaugee.
3. Ajouter progressivement le titrant.
4. Reperer l'equivalence.
5. Utiliser la relation stoechiometrique.

Erreur classique : confondre volume verse total et volume a l'equivalence.

## 5. Protocole type : etalonnage d'un capteur

Objectif : relier une grandeur physique a une tension ou une resistance.

Etapes :

1. Mesurer le signal pour plusieurs valeurs connues.
2. Tracer la courbe d'etalonnage.
3. Modeliser par une droite ou une courbe.
4. Utiliser le modele pour determiner une valeur inconnue.

Exemple : thermistance.

Si la relation est lineaire :

$$U = aT + b$$

alors :

$$T = \\frac{U-b}{a}$$

## 6. Protocole type : diffraction

Objectif : determiner une longueur d'onde ou une largeur de fente.

Relation :

$$\\theta \\approx \\frac{\\lambda}{a}$$

Pour petits angles :

$$\\theta \\approx \\frac{L}{2D}$$

avec $L$ largeur de la tache centrale et $D$ distance fente-ecran.

Donc :

$$\\lambda \\approx a\\frac{L}{2D}$$

Sources d'incertitude :

- mesure de $L$ ;
- position de l'ecran ;
- alignement du laser ;
- largeur reelle de la fente.

## 7. Protocole type : video de mouvement

Objectif : exploiter une chronophotographie ou une video.

Etapes :

1. Definir l'echelle spatiale.
2. Pointer les positions du centre de masse.
3. Choisir le referentiel.
4. Calculer les vitesses entre deux positions.
5. Identifier l'acceleration ou verifier un modele.

Vitesse approchee :

$$v_i \\approx \\frac{M_{i-1}M_{i+1}}{2\\Delta t}$$

Si les points sont de plus en plus espaces, la vitesse augmente.

## 8. Protocole type : circuit RC

Objectif : mesurer la constante de temps $\\tau$.

Relation :

$$\\tau = RC$$

Sur une courbe de charge, $\\tau$ correspond au temps pour atteindre environ 63 % de la tension finale :

$$u_C(\\tau) \\approx 0,63E$$

Sur une decharge :

$$u_C(\\tau) \\approx 0,37U_0$$

## 9. Questions type bac

### Question 1

Une courbe experimentale ne passe pas exactement par l'origine alors que le modele le prevoit. Que peut-on dire ?

Reponse attendue : discuter incertitudes, erreur de zero, biais instrumental ou modele incomplet. Ne pas dire simplement "l'experience est fausse".

### Question 2

Pourquoi repeter une mesure ?

Reponse attendue : reduire l'effet des erreurs aleatoires, estimer une incertitude, verifier la reproductibilite.

### Question 3

Pourquoi un protocole doit-il isoler une seule variable ?

Reponse attendue : pour attribuer l'effet observe a cette variable et non a un facteur parasite.
