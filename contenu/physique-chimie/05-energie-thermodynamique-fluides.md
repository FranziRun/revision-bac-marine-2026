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

## 8. Cours approfondi : bilans d'energie

Un bilan d'energie doit toujours definir le systeme. On ne dit pas seulement "il y a de la chaleur" : on precise qui recoit ou cede l'energie.

### Signes dans le premier principe

Pour un systeme donne :

$$\Delta U = W + Q$$

- $Q>0$ si le systeme recoit un transfert thermique.
- $Q<0$ si le systeme cede un transfert thermique.
- $W>0$ si le systeme recoit un travail.
- $W<0$ si le systeme fournit un travail.

Au lycee, les exercices utilisent souvent des versions simplifiees, mais le sens physique doit rester clair.

### Calorimetrie : le reflexe conservation

Si deux corps echangent de l'energie thermique et que les pertes sont negligeables :

$$Q_{\text{recu}}+Q_{\text{cede}}=0$$

Exemple : eau froide + metal chaud.

$$m_e c_e(T_f-T_{e,i}) + m_m c_m(T_f-T_{m,i})=0$$

Le corps chaud a $T_f-T_{m,i}<0$, donc il cede de l'energie.

## 9. Gaz parfait : comprendre le modele

Le modele du gaz parfait suppose des particules ponctuelles, sans interaction significative entre elles hors chocs. Il fonctionne mieux pour un gaz dilue, a temperature pas trop basse et pression pas trop elevee.

$$PV=nRT$$

Consequences :

- a $n$ et $T$ constants, si $V$ diminue, $P$ augmente ;
- a $n$ et $V$ constants, si $T$ augmente, $P$ augmente ;
- a $P$ et $T$ constants, $V$ est proportionnel a $n$.

Piege majeur : $T$ doit etre en kelvin.

$$T(K)=\theta(^\circ C)+273,15$$

## 10. Fluides : debit, vitesse et pression

Le debit volumique represente le volume qui traverse une section par unite de temps.

$$D_v=Sv$$

Si le fluide est incompressible et si le debit se conserve, une section plus petite impose une vitesse plus grande. C'est le meme volume qui doit passer par unite de temps.

Bernoulli traduit une conservation d'energie mecanique par unite de volume :

$$P+\frac12\rho v^2+\rho gz=constante$$

Chaque terme a l'unite d'une pression, le pascal :

$$1\,Pa=1\,N.m^{-2}=1\,J.m^{-3}$$

Ne pas appliquer Bernoulli si l'exercice signale des pertes importantes, une pompe, une turbulence forte ou un fluide compressible sans adaptation.

## 11. Exercices premium

### Exercice 4 : melange thermique

On verse $m_1=0,300\,kg$ d'eau a $20,0^\circ C$ dans un recipient contenant $m_2=0,200\,kg$ d'eau a $70,0^\circ C$. On neglige les pertes et la capacite thermique du recipient.

1. Ecrire le bilan thermique.
2. Determiner la temperature finale.

Correction guidee :

$$m_1c(T_f-T_1)+m_2c(T_f-T_2)=0$$

Comme $c$ est le meme :

$$m_1(T_f-T_1)+m_2(T_f-T_2)=0$$

Resultat :

$$T_f=\frac{m_1T_1+m_2T_2}{m_1+m_2}=40,0^\circ C$$

### Exercice 5 : seringue et gaz parfait

Une seringue contient une quantite fixe d'air a $T=293\,K$. Le volume passe de $60,0\,mL$ a $30,0\,mL$.

1. Quelle grandeur reste constante si la temperature ne change pas ?
2. Comment varie la pression ?
3. Si la pression initiale vaut $1,0\times10^5\,Pa$, donner la pression finale.

Point de verification : $PV=constante$, donc $P_f=2,0\times10^5\,Pa$.

### Exercice 6 : Venturi qualitatif et quantitatif

De l'eau circule horizontalement dans une conduite. En A, la section vaut $S_A=4,0\,cm^2$ et la vitesse $v_A=1,0\,m.s^{-1}$. En B, la section vaut $S_B=2,0\,cm^2$.

1. Calculer le debit volumique en A.
2. Determiner $v_B$.
3. En utilisant Bernoulli qualitativement, comparer $P_A$ et $P_B$.

Correction :

$$D_v=S_Av_A=4,0\times10^{-4}\,m^3.s^{-1}$$

$$v_B=\frac{D_v}{S_B}=2,0\,m.s^{-1}$$

La conduite est horizontale, la vitesse augmente en B, donc la pression y diminue dans le modele ideal.

## 12. Experience : calorimetrie

Objectif : determiner la capacite thermique massique d'un metal.

Protocole :

1. Chauffer le metal dans de l'eau chaude jusqu'a une temperature connue.
2. Mesurer la masse d'eau froide dans un calorimetre.
3. Introduire rapidement le metal chaud dans l'eau.
4. Mesurer la temperature finale.
5. Ecrire le bilan thermique en tenant compte, si necessaire, du calorimetre.

Sources d'erreur :

- pertes thermiques vers l'air ;
- metal pas exactement a la temperature supposee ;
- lecture de temperature trop tardive ;
- capacite thermique du recipient negligee.

Phrase de conclusion : si la valeur experimentale est plus faible que la valeur tabulee, des pertes thermiques ou une temperature initiale mal connue peuvent expliquer l'ecart.

## 13. Routine de 4h pour le dimanche 31 mai apres-midi

| Temps | Travail | Livrable |
|---:|---|---|
| 35 min | Puissance, energie, signes de $Q$ et $W$ | 8 questions flash |
| 45 min | Calorimetrie | 2 bilans complets |
| 35 min | Gaz parfait | 3 conversions et calculs |
| 45 min | Fluides et Bernoulli | 2 exercices debit/pression |
| 55 min | Exercices 4 a 6 | Corrections annotees |
| 25 min | Experience calorimetrie | Protocole + erreurs |

## 14. Questions flash de consolidation

1. Pourquoi $T$ doit-elle etre en kelvin dans $PV=nRT$ ?
2. Pourquoi $\\Delta T$ peut-il etre exprime en kelvins ou en degres Celsius ?
3. Que signifie $Q<0$ pour un systeme ?
4. Pourquoi la pression peut-elle diminuer quand la vitesse d'un fluide augmente ?
5. Dans quelles conditions Bernoulli est-il applicable ?

Reponses attendues :

1. Le modele du gaz parfait utilise la temperature absolue.
2. Une difference de temperature a la meme valeur en K et en degres Celsius.
3. Le systeme cede un transfert thermique.
4. Dans un ecoulement ideal horizontal, l'energie de pression peut se convertir en energie cinetique.
5. Ecoulement stationnaire, fluide incompressible, pertes negligeables, pas de machine ajoutee dans le troncon.

### Mini-exercice

Un gaz parfait a $P_1=1,0\\times10^5\\,Pa$, $V_1=2,0\\,L$ et $T$ constante. On le comprime a $V_2=0,80\\,L$.

1. Ecrire la relation utile.
2. Calculer $P_2$.
3. Dire pourquoi le resultat est coherent.

Correction :

$$P_1V_1=P_2V_2$$

$$P_2=\\frac{P_1V_1}{V_2}=2,5\\times10^5\\,Pa$$

La pression augmente car le volume diminue a temperature et quantite de matiere constantes.

## 15. Approfondissement : changements d'etat

La formule $Q=mc\Delta T$ ne s'applique que lorsque la temperature change sans changement d'etat. Lors d'un changement d'etat, la temperature peut rester constante pendant que le systeme recoit ou cede de l'energie.

On utilise alors une energie de changement d'etat :

$$Q=mL$$

avec :

- $Q$ en J ;
- $m$ en kg ;
- $L$ en J.kg$^{-1}$.

Exemple : faire fondre de la glace a $0^\circ C$ demande de l'energie sans augmenter immediatement sa temperature.

### Exercice avance 7 : glace dans l'eau

On introduit $m_g=20,0\,g$ de glace a $0^\circ C$ dans $m_e=200\,g$ d'eau a $25,0^\circ C$. On donne $L_f=3,34\times10^5\,J.kg^{-1}$ et $c_e=4180\,J.kg^{-1}.K^{-1}$.

1. Calculer l'energie necessaire pour faire fondre toute la glace.
2. Calculer l'energie que l'eau chaude peut ceder si elle refroidit jusqu'a $0^\circ C$.
3. Toute la glace fond-elle ?

Correction :

$$Q_f=m_gL_f=0,0200\times3,34\times10^5=6,68\times10^3\,J$$

$$Q_e=m_ec_e\Delta T=0,200\times4180\times25,0=2,09\times10^4\,J$$

L'eau peut fournir plus que l'energie de fusion : toute la glace fond.

## 16. Machines thermiques : rendement

Un convertisseur d'energie ne transforme jamais toute l'energie recue en energie utile. Le rendement est :

$$\eta=\frac{E_{utile}}{E_{recue}}$$

ou, avec des puissances :

$$\eta=\frac{P_{utile}}{P_{recue}}$$

Il est sans unite et souvent exprime en pourcentage.

### Exercice avance 8 : moteur

Un moteur recoit une puissance thermique $P_{recue}=12\,kW$ et fournit une puissance mecanique utile $P_u=3,6\,kW$.

1. Calculer le rendement.
2. Calculer la puissance perdue.
3. Sous quelle forme l'energie perdue peut-elle etre evacuee ?

Correction :

$$\eta=\frac{3,6}{12}=0,30=30\,\%$$

Puissance perdue : $8,4\,kW$, principalement sous forme thermique et sonore.

## 17. Fluides : pression hydrostatique

Dans un liquide au repos, la pression augmente avec la profondeur :

$$P=P_0+\rho g h$$

avec $h$ la profondeur sous la surface.

Cette relation n'est pas Bernoulli : elle concerne un fluide au repos. Elle explique pourquoi la pression est plus grande au fond d'une piscine qu'a la surface.

### Exercice avance 9 : plongee

Un plongeur se trouve a $h=12\,m$ sous la surface de l'eau. On prend $\rho=1000\,kg.m^{-3}$ et $P_0=1,0\times10^5\,Pa$.

1. Calculer la surpression due a l'eau.
2. Calculer la pression totale.
3. Comparer a la pression atmospherique.

Correction :

$$\rho gh=1000\times9,81\times12\approx1,18\times10^5\,Pa$$

$$P\approx2,18\times10^5\,Pa$$

La pression est un peu plus du double de la pression atmospherique.
