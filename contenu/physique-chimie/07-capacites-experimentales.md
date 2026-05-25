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

## 10. Methode premium : rediger une reponse experimentale

Une reponse experimentale doit toujours relier observation, mesure et modele.

Structure simple :

1. **J'observe/je mesure** : valeur, tendance, courbe.
2. **J'utilise le modele** : formule, relation, proportionnalite.
3. **Je conclus** : compatibilite, valeur estimee, limite.

Exemple :

> On lit sur la courbe que $u_C$ atteint $0,63E$ vers $0,47\\,s$. Or, pour la charge d'un condensateur dans un circuit RC, cette date correspond a la constante de temps $\\tau$. On en deduit donc $\\tau\\approx0,47\\,s$.

## 11. Incertitudes : aller plus loin sans se perdre

Au bac, on attend surtout un raisonnement qualitatif rigoureux.

### Ecart relatif

$$\\epsilon=\\frac{|x_{exp}-x_{ref}|}{x_{ref}}\\times100$$

Interpretation :

- si $\\epsilon$ est faible, le resultat est proche de la reference ;
- s'il est eleve, chercher erreur de protocole, incertitude dominante ou limite du modele.

### Compatibilite

Si on donne :

$$x_1=x_{mes,1}\\pm u(x_1)$$

et :

$$x_2=x_{mes,2}\\pm u(x_2)$$

on compare les intervalles. S'ils se recouvrent, les valeurs peuvent etre compatibles. S'ils ne se recouvrent pas, l'ecart est significatif au regard des incertitudes annoncees.

Phrase prete :

> Les intervalles de valeurs compatibles se recouvrent ; on ne peut donc pas affirmer que les deux valeurs sont differentes compte tenu des incertitudes.

## 12. Protocoles experimentaux a savoir expliquer

### Determiner une concentration par titrage conductimetrique

Etapes :

1. Prelever un volume precis de solution titree avec une pipette jaugee.
2. Placer dans un becher avec une sonde conductimetrique.
3. Remplir la burette avec la solution titrante.
4. Verser progressivement et relever la conductivite.
5. Tracer $\\sigma=f(V)$.
6. Reperer l'equivalence par intersection de deux portions de droites.
7. Calculer la concentration avec la stoechiometrie.

Questions pieges :

- Pourquoi ajouter de l'eau distillee dans le becher ne change-t-il pas la quantite titree ? Parce qu'on dilue, mais on ne modifie pas la quantite de matiere de l'espece prelevee.
- Pourquoi rincer la burette avec la solution titrante ? Pour eviter une dilution par l'eau residuelle.

### Determiner une vitesse par video

Pour des positions $M_i$ separees par un intervalle de temps $\\Delta t$ :

$$v_i\\approx\\frac{M_{i-1}M_{i+1}}{2\\Delta t}$$

Si on demande une acceleration, on compare les vecteurs vitesse. Une acceleration non nulle correspond a une variation de direction, de valeur, ou des deux.

### Etalonner un capteur

Un capteur n'est utile que si son signal est relie a une grandeur connue. L'etalonnage permet de construire cette relation.

Exemple :

$$U=aT+b$$

La sensibilite du capteur est la pente $a$ : plus $a$ est grand, plus une petite variation de temperature produit une variation de tension visible.

## 13. Exercices experimentaux

### Exercice 4 : compatibilite

Une experience donne :

$$g_{exp}=9,6\\pm0,3\\,m.s^{-2}$$

La valeur de reference est :

$$g_{ref}=9,81\\,m.s^{-2}$$

1. Donner l'intervalle experimental.
2. Dire si la valeur de reference est compatible.
3. Proposer une source d'ecart.

Correction : intervalle $[9,3;9,9]$ ; $9,81$ appartient a l'intervalle, donc compatible ; frottements, pointage video, echelle.

### Exercice 5 : pente et unite

On trace $n$ en mol en fonction du volume $V$ en L. La droite a pour pente $a=0,150$.

1. Quelle est l'unite de la pente ?
2. Quelle grandeur physique represente-t-elle si $n=CV$ ?
3. Comment utiliser cette pente pour determiner une concentration ?

Points de verification : mol.L$^{-1}$ ; concentration ; $C=a$.

### Exercice 6 : protocole a critiquer

Un eleve veut mesurer la longueur d'onde d'un laser par diffraction. Il place l'ecran "assez loin", ne mesure pas la largeur de la fente, et mesure la tache centrale a l'oeil sans regle precise.

1. Identifier trois faiblesses du protocole.
2. Proposer trois ameliorations.
3. Dire quelle relation sera utilisee.

Pistes : mesurer $D$, connaitre $a$, utiliser une regle ou logiciel, aligner le montage, repeter la mesure.

## 14. Mini-sujets ECE

### Sujet ECE 1 : verifier une loi de proportionnalite

Objectif : verifier que la periode $T$ d'un signal est l'inverse de la frequence $f$.

Travail :

- calculer $1/f$ ;
- comparer a $T$ ;
- tracer si necessaire $T=f(1/f)$ ;
- conclure sur la proportionnalite.

### Sujet ECE 2 : concentration d'une solution coloree

Objectif : determiner une concentration par etalonnage.

Travail :

- mesurer l'absorbance de solutions etalons ;
- tracer $A=f(C)$ ;
- utiliser la droite d'etalonnage ;
- discuter la dilution si l'absorbance inconnue sort de la gamme.

### Sujet ECE 3 : frottements sur une rampe

Objectif : montrer que l'energie mecanique n'est pas conservee.

Travail :

- mesurer hauteur initiale et vitesse finale ;
- calculer $E_{m,i}$ et $E_{m,f}$ ;
- conclure sur l'energie dissipee ;
- proposer une cause experimentale.

## 15. Routine de 4h pour le mardi 9 juin apres-midi

| Temps | Travail | Livrable |
|---:|---|---|
| 35 min | Incertitudes et compatibilite | 4 phrases propres |
| 40 min | Graphiques : pente, origine, modele | 3 lectures |
| 45 min | Protocoles titrage/diffraction/RC | 3 protocoles resumes |
| 45 min | Exercices 4 a 6 | Corrections annotees |
| 40 min | Mini-sujets ECE | 2 plans experimentaux |
| 35 min | Fiche erreurs experimentales | Liste personnelle |

## 16. Banque de phrases pour conclure une experience

- "La valeur experimentale est compatible avec la valeur de reference car celle-ci appartient a l'intervalle d'incertitude."
- "L'ecart observe peut s'expliquer par un biais de mesure, une lecture graphique approximative ou une limite du modele."
- "La courbe obtenue est proche d'une droite passant par l'origine, ce qui valide le modele de proportionnalite dans les incertitudes."
- "La pente de la droite represente la grandeur cherchee ; son unite se deduit du rapport des unites des axes."
- "Repeter la mesure permet d'estimer la dispersion et de reduire l'influence d'erreurs aleatoires."

## 17. Exercice final : choisir le bon protocole

Associer la situation au protocole.

| Situation | Protocole attendu |
|---|---|
| Determiner une concentration inconnue | titrage ou etalonnage |
| Determiner une longueur d'onde | diffraction |
| Verifier une loi d'Ohm | caracteristique $U=f(I)$ |
| Determiner une constante de temps | acquisition de charge/decharge RC |
| Mesurer une acceleration | video ou chronophotographie |

Pour chaque ligne, Marine doit savoir nommer la grandeur mesuree, la formule exploitee et une source d'incertitude.

## 18. Approfondissement : construire un protocole robuste

Un protocole robuste doit etre reproductible. Cela signifie qu'un autre eleve doit pouvoir le suivre et obtenir une mesure comparable.

Elements indispensables :

- materiel precis ;
- grandeur mesuree ;
- grandeur controlee ;
- nombre de mesures ;
- methode d'exploitation ;
- incertitudes principales ;
- consigne de securite si necessaire.

### Exemple : mesurer une resistance

Protocole :

1. Monter un circuit avec generateur reglable, conducteur ohmique, amperemetre en serie, voltmetre en derivation.
2. Faire varier la tension.
3. Relever plusieurs couples $(I,U)$.
4. Tracer $U=f(I)$.
5. Modeliser par une droite.
6. Identifier la pente a $R$.

Incertitudes : precision des appareils, echauffement du conducteur, lecture, mauvais branchement.

## 19. Exploitation avancee d'une droite

Si une droite experimentale ne passe pas par l'origine alors que le modele prevoit $y=ax$, il ne faut pas conclure immediatement que le modele est faux.

Causes possibles :

- erreur de zero ;
- offset d'un capteur ;
- grandeur parasite constante ;
- incertitudes de mesure ;
- modele incomplet.

Phrase de copie :

> L'ordonnee a l'origine non nulle peut indiquer un biais experimental. Le modele de proportionnalite reste acceptable si l'ecart est faible devant les incertitudes et si les points sont globalement alignes.

### Exercice avance 7 : etalonnage

Un capteur donne la relation experimentale $U=0,048C+0,012$, avec $U$ en V et $C$ en mmol.L$^{-1}$. On mesure $U=0,300\,V$ pour une solution inconnue.

1. Calculer $C$.
2. Que represente $0,012\,V$ ?
3. Pourquoi ne faut-il pas utiliser directement $U=0,048C$ ?

Correction :

$$C=\frac{U-0,012}{0,048}=\frac{0,288}{0,048}=6,0\,mmol.L^{-1}$$

$0,012\,V$ est un offset. L'oublier surestimerait la concentration.

## 20. Experience difficile : valider un modele

On mesure la periode d'un pendule pour differentes longueurs. Le modele fourni est :

$$T=2\pi\sqrt{\frac{\ell}{g}}$$

Pour verifier le modele, il est plus efficace de tracer $T^2$ en fonction de $\ell$ :

$$T^2=\frac{4\pi^2}{g}\ell$$

La pente vaut donc :

$$a=\frac{4\pi^2}{g}$$

### Exercice avance 8 : pendule

Une regression donne une pente $a=4,05\,s^2.m^{-1}$ pour la courbe $T^2=f(\ell)$.

1. En deduire $g$.
2. Comparer a $9,81\,m.s^{-2}$.
3. Proposer une source d'ecart.

Correction :

$$g=\frac{4\pi^2}{a}=\frac{39,48}{4,05}\approx9,75\,m.s^{-2}$$

La valeur est proche de $9,81\,m.s^{-2}$. Ecarts possibles : angle trop grand, frottements, mesure de longueur, chronometrage.
