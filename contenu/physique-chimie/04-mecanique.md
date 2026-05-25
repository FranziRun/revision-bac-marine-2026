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

## 8. Cours approfondi : choisir entre Newton et energie

Un probleme de mecanique peut souvent se traiter par deux voies. Il faut choisir la plus efficace.

| Question posee | Methode souvent utile | Pourquoi |
|---|---|---|
| acceleration, equation horaire, force inconnue | Newton | relation directe entre forces et acceleration |
| vitesse apres une chute, hauteur maximale, frottements | energie | evite parfois d'ecrire toute la trajectoire |
| choc ou recul | quantite de mouvement | conservation possible pour un systeme isole |
| trajectoire de projectile | equations horaires | separation horizontale/verticale |

Avant de calculer, toujours ecrire :

1. Systeme.
2. Referentiel.
3. Forces exterieures.
4. Hypotheses : frottements negliges ou non, referentiel galileen, champ uniforme.
5. Axe et sens positif.

### Projection vectorielle

La deuxieme loi est :

$$\sum \vec{F}_{ext}=m\vec{a}$$

Elle devient exploitable seulement apres projection. Exemple sur un axe vertical oriente vers le haut, pour une chute libre :

$$\sum F_z=-mg=ma_z$$

donc :

$$a_z=-g$$

Le signe vient du choix de l'axe. Changer d'axe ne change pas la physique, mais change l'ecriture.

## 9. Projectile : modele complet

Pour un projectile lance depuis l'origine avec une vitesse initiale $\vec{v_0}$ faisant un angle $\alpha$ avec l'horizontale, sans frottements :

$$a_x=0$$

$$a_z=-g$$

Donc :

$$v_x(t)=v_0\cos\alpha$$

$$v_z(t)=v_0\sin\alpha-gt$$

$$x(t)=v_0\cos\alpha\,t$$

$$z(t)=v_0\sin\alpha\,t-\frac12gt^2$$

Conditions : champ de pesanteur uniforme, frottements negliges, referentiel terrestre suppose galileen.

Point cle : le mouvement horizontal est uniforme, le mouvement vertical est uniformement accelere.

## 10. Energie mecanique et travail des forces

Si l'energie mecanique varie, c'est qu'une force non conservative travaille, par exemple un frottement.

On peut ecrire qualitativement :

$$\Delta E_m = W_{\text{forces non conservatives}}$$

Si les frottements dissipent de l'energie :

$$E_{m,f}<E_{m,i}$$

L'energie ne disparait pas : elle est transferee sous forme thermique, sonore, deformation, etc.

### Pieges

- La masse s'elimine parfois dans les chutes sans frottements, mais pas toujours.
- Au sommet d'un projectile, seule la composante verticale de la vitesse est nulle ; la vitesse horizontale reste non nulle.
- Une force perpendiculaire au deplacement ne travaille pas.
- La reaction normale d'un support ne travaille pas si le mouvement est tangent au support.

## 11. Exercices premium

### Exercice 4 : projectile oblique

Une balle est lancee depuis le sol avec $v_0=18,0\,m.s^{-1}$ et $\alpha=35^\circ$. On neglige les frottements.

1. Ecrire les equations horaires $x(t)$ et $z(t)$.
2. Determiner la date du sommet.
3. Estimer la hauteur maximale.

Indications :

$$v_{0z}=v_0\sin\alpha$$

Au sommet : $v_z=0$.

Points de verification : $v_{0z}\approx10,3\,m.s^{-1}$ ; $t_s\approx1,05\,s$ ; $h_{max}\approx5,4\,m$.

### Exercice 5 : plan incline

Un solide de masse $m=2,0\,kg$ glisse sans frottement sur un plan incline d'angle $\alpha=20^\circ$.

1. Faire le bilan des forces.
2. Projeter la deuxieme loi selon l'axe du plan.
3. Donner l'acceleration.

Correction courte :

Forces : poids $\vec{P}$ et reaction normale $\vec{R}$.

Sur l'axe du plan :

$$mg\sin\alpha=ma$$

donc :

$$a=g\sin\alpha\approx3,35\,m.s^{-2}$$

### Exercice 6 : frottements par energie

Un objet de masse $m=1,5\,kg$ part du repos a une hauteur $h=3,0\,m$. En bas, sa vitesse vaut $v=6,2\,m.s^{-1}$.

1. Calculer $E_{m,i}$.
2. Calculer $E_{m,f}$.
3. En deduire l'energie dissipee par frottement.
4. Si la distance parcourue sur la rampe vaut $L=5,0\,m$, estimer la force de frottement moyenne.

Points de verification :

$$E_{m,i}=mgh\approx44,1\,J$$

$$E_{m,f}=\frac12mv^2\approx28,8\,J$$

Energie dissipee $\approx15,3\,J$ ; force moyenne $\approx3,1\,N$.

## 12. Experience : exploiter une video de chute

Protocole :

1. Filmer une balle en chute avec une regle visible pour l'echelle.
2. Pointer la position du centre de la balle image par image.
3. Relever $z(t)$.
4. Modeliser par une fonction du type $z(t)=z_0+v_0t-\frac12gt^2$.
5. Comparer la valeur obtenue de $g$ a $9,81\,m.s^{-2}$.

Questions possibles :

- Pourquoi placer une echelle dans le plan du mouvement ? Pour convertir pixels en metres.
- Pourquoi pointer le centre de masse ? Pour suivre un point representatif du systeme.
- Pourquoi les frottements peuvent-ils expliquer un ecart ? Le modele de chute libre les neglige.

## 13. Routine de 4h pour le samedi 30 mai apres-midi

| Temps | Travail | Livrable |
|---:|---|---|
| 35 min | Newton : systeme, referentiel, forces, projection | 3 bilans de forces |
| 45 min | Projectile et equations horaires | 1 exercice complet |
| 45 min | Energie mecanique et frottements | 2 bilans energetiques |
| 55 min | Exercices 4 a 6 | Corrections annotees |
| 25 min | Video/experience | Protocole explique |
| 15 min | Auto-test formules | 8 formules avec unites |

## 14. Questions de redaction type bac

1. Pourquoi doit-on preciser le referentiel ?
2. Pourquoi la deuxieme loi de Newton est-elle vectorielle ?
3. Comment justifier que l'energie mecanique n'est pas conservee ?
4. Pourquoi la masse disparait-elle dans certaines chutes sans frottements ?
5. Comment expliquer qu'une vitesse soit nulle alors que l'acceleration ne l'est pas ?

Reponses attendues :

- Le mouvement depend du referentiel choisi.
- Les forces et l'acceleration ont direction et sens ; il faut projeter.
- Une force non conservative, comme un frottement, travaille et dissipe de l'energie.
- Dans $mgh=\\frac12mv^2$, la masse est presente des deux cotes.
- Au sommet d'une trajectoire verticale, la vitesse verticale s'annule mais le poids agit toujours.

### Mini-exercice de synthese

Un objet descend une rampe avec frottements. On connait $h$, $m$, $v_f$ et la longueur $L$ de la rampe.

1. Ecrire l'energie mecanique initiale.
2. Ecrire l'energie mecanique finale.
3. Exprimer l'energie dissipee.
4. Si on suppose un frottement moyen constant, exprimer $f$ en fonction de l'energie dissipee et de $L$.

Point de verification :

$$E_{diss}=mgh-\\frac12mv_f^2$$

$$f\\approx\\frac{E_{diss}}{L}$$

## 15. Approfondissement : mouvement circulaire et acceleration

Un mouvement peut etre accelere meme si la valeur de la vitesse reste constante. C'est le cas d'un mouvement circulaire uniforme : le vecteur vitesse change de direction a chaque instant.

Pour un mouvement circulaire de rayon $R$ et de vitesse $v$ constante, l'acceleration est dirigee vers le centre :

$$a=\frac{v^2}{R}$$

Cette acceleration est dite centripete. Elle n'est pas une nouvelle force : elle est la consequence de la resultante des forces dirigee vers le centre.

Exemple : une voiture dans un virage a vitesse constante subit une acceleration parce que sa direction change. Si les frottements avec la route ne fournissent pas assez de force laterale, la voiture glisse.

### Exercice avance 7 : virage

Une voiture de masse $m=1000\,kg$ prend un virage de rayon $R=50\,m$ a la vitesse $v=12\,m.s^{-1}$.

1. Calculer l'acceleration centripete.
2. Calculer la force resultante horizontale necessaire.
3. Expliquer le role des frottements.

Correction :

$$a=\frac{v^2}{R}=\frac{144}{50}=2,88\,m.s^{-2}$$

$$F=ma=2,88\times10^3\,N$$

Les frottements statiques entre pneus et route fournissent la force laterale qui courbe la trajectoire.

## 16. Quantite de mouvement et recul

Pour un systeme isole ou pseudo-isole, la quantite de mouvement totale se conserve :

$$\vec{p}=m\vec{v}$$

$$\sum \vec{p}_{avant}=\sum \vec{p}_{apres}$$

Cette methode est utile pour les explosions, reculs ou collisions simples. Elle ne remplace pas l'energie : lors d'un choc, l'energie cinetique n'est pas toujours conservee.

### Exercice avance 8 : recul

Un patineur de masse $M=60\,kg$ immobile lance vers l'avant un medecine-ball de masse $m=3,0\,kg$ a la vitesse $v=4,0\,m.s^{-1}$ par rapport au sol. On neglige les frottements.

1. Ecrire la conservation de la quantite de mouvement.
2. Determiner la vitesse de recul du patineur.
3. Pourquoi l'energie cinetique finale n'est-elle pas nulle alors qu'elle etait nulle au depart ?

Correction :

Au depart, la quantite de mouvement totale est nulle.

$$m v + M V=0$$

$$V=-\frac{mv}{M}=-\frac{3,0\times4,0}{60}=-0,20\,m.s^{-1}$$

L'energie finale provient du travail musculaire du patineur.

## 17. Probleme de synthese : projectile avec cible

Une balle est lancee horizontalement depuis une hauteur $h=2,45\,m$. La cible est situee a $d=5,0\,m$ horizontalement. On neglige les frottements.

1. Determiner la duree de chute.
2. En deduire la vitesse horizontale initiale necessaire pour atteindre la cible.
3. Expliquer pourquoi la masse n'intervient pas.

Correction :

$$h=\frac12gt^2$$

$$t=\sqrt{\frac{2h}{g}}=\sqrt{\frac{4,90}{9,81}}\approx0,707\,s$$

$$v_0=\frac{d}{t}\approx7,1\,m.s^{-1}$$

La masse s'elimine car l'acceleration de chute libre vaut $g$ si les frottements sont negliges.
