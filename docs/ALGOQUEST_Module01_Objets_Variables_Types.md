# ALGO QUEST — INF111 — Banque d'exercices
## LOT 1 — Module 1 : Objets, variables, types et actions élémentaires (30 exercices)

> Statut : **lot 1 sur 10** (Module 1). Tous les codes Python et C de ce lot ont été **exécutés** pour vérifier les sorties annoncées (Python 3, gcc `-Wall`).

---

## 0. Plan global de répartition (pour garantir les 240 exercices)

Quotas par module et par type. Les totaux de colonnes donnent exactement la répartition demandée (48 / 48 / 48 / 36 / 24 / 36).

| Module | Total | QCM | Traçage | Débogage | À compléter | Prog. complet | Construction |
|---|---|---|---|---|---|---|---|
| 1. Objets, variables, types | 30 | 6 | 6 | 6 | 4 | 3 | 5 |
| 2. Opérateurs, expressions | 20 | 4 | 4 | 4 | 3 | 2 | 3 |
| 3. Structures alternatives | 30 | 6 | 6 | 6 | 4 | 3 | 5 |
| 4. Boucles, itérations | 30 | 6 | 6 | 6 | 4 | 3 | 5 |
| 5. Fonctions, procédures | 10 | 2 | 2 | 2 | 2 | 1 | 1 |
| 6. Tableaux et listes | 40 | 8 | 8 | 8 | 6 | 4 | 6 |
| 7. Recherche | 20 | 4 | 4 | 4 | 3 | 2 | 3 |
| 8. Tris | 20 | 4 | 4 | 4 | 3 | 2 | 3 |
| 9. Chaînes de caractères | 20 | 4 | 4 | 4 | 3 | 2 | 3 |
| 10. Piles et files | 20 | 4 | 4 | 4 | 4 | 2 | 2 |
| **Total** | **240** | **48 (20 %)** | **48 (20 %)** | **48 (20 %)** | **36 (15 %)** | **24 (10 %)** | **36 (15 %)** |

Répartition des langages visée : Python 120 (50 %), C 72 (30 %), pseudo-code 48 (20 %). Chaque module la respecte au prorata ; le Module 1 la respecte exactement (15 / 9 / 6).

Convention des difficultés : **F** = facile, **I** = intermédiaire, **D** = difficile. Barème de chaque exercice : **/10**.

---

## 1. Tableau de répartition du Module 1

### 1.1 Types × difficultés

| Type | F | I | D | Total |
|---|---|---|---|---|
| QCM | 3 | 2 | 1 | 6 |
| Traçage | 2 | 3 | 1 | 6 |
| Débogage | 2 | 2 | 2 | 6 |
| Code à compléter | 3 | 1 | 0 | 4 |
| Programme complet (Python / Pyodide) | 1 | 1 | 1 | 3 |
| Construction d'algorithme | 1 | 3 | 1 | 5 |
| **Total** | **12** | **12** | **6** | **30** |

### 1.2 Langages

| Langage | Exercices | Nombre |
|---|---|---|
| Python | 02, 04, 06, 08, 09, 12, 13, 14, 18, 19, 22, 23, 24, 25, 28 | 15 (50 %) |
| C | 03, 05, 07, 10, 15, 16, 20, 27, 29 | 9 (30 %) |
| Pseudo-code | 01, 11, 17, 21, 26, 30 | 6 (20 %) |

### 1.3 Compétences travaillées (résolution de problèmes transversale)
Comprendre le problème (01, 26, 27, 30) · identifier données et résultats (27, 30) · concevoir (26, 28, 29, 30) · écrire un algorithme (21, 26, 30) · tracer (07 à 12) · détecter et corriger (13 à 18) · traduire en Python/C (20, 30) · tester (23 à 25).

---

## 2. Points d'attention sur les documents (contradictions et lacunes)

1. **Indices des tableaux** : le support de Pr ATSA ETOUNDI écrit `A[1]` pour la première case, alors que le cours INF 111 (Etoundi Tsanga) fixe « indices de tableaux commençant à 0 » (§5.2) et que Python/C commencent à 0. *Décision : la banque suit la convention 0.* À préciser aux étudiants.
2. **Notations du pseudo-code** : le support Atsa utilise `P<-1`, `afficher`, `Tantque … Fintantque`, `Répéter … Jusqu'à` ; le cours Etoundi Tsanga utilise `←`, `Écrire`/`Lire`, `retourner`, `fin tant que`. *Décision : la banque utilise la notation du cours Etoundi Tsanga (`←`, `Lire`, `Écrire`, `var … : type`, `constante`, virgule décimale).*
3. **« Si imbriqué »** : dans le support Atsa, le « Si imbriqué » est présenté avec la syntaxe `cas … selon`. Ce n'est pas le même objet qu'un si dans un si. À clarifier dans les modules 3.
4. **Tri fusion** (support Atsa) : le pseudo-code contient des lignes issues du tri à bulles (`POUR i VARIANT DE 1 A n - 1 - passage …`). Il est incomplet/erroné ; les exercices du module 8 s'appuieront sur le principe, pas sur ce pseudo-code.
5. **TD n°1** : l'énoncé 20 (« somme des cubes de 53 à n³ ») est ambigu (53 ou 5³ ?) ; l'énoncé 12 mentionne `do` alors que le cours C ne l'appelle que `do-while`.
6. **Le Cours 1 / Cours 2** : le support « Cours 2 » renvoie à un « Cours 1 » sur l'organisation des données (TAD), qui correspond au document Etoundi Tsanga « Introduction à l'algorithmique ». Cohérent, mais le support de TAD n'est pas traité en C/Python : les TAD ne sont pas exploités dans ce module.
7. **Document 4 (cours Etoundi Tsanga)** : le texte est tronqué à la fin du chapitre 10 (« réutiliser… ») ; les chapitres suivants (récursivité, TAD, recherche, tri) ne sont pas dans le fichier fourni. Pour les modules concernés, je me baserai sur les supports Atsa et sur le Cours 2.

**Approfondissement signalé** : aucun dans ce lot (toutes les notions ont été vues dans les supports : `input`/`int`/`float`/`str`, f-strings avec `:.2f`, `len`, `sizeof`, `const`, `#define`, `stdbool.h`, cast, `scanf`/`&`, `\0`).

---

## 3. LES 30 EXERCICES

---

### M1-01 — Les trois attributs d'une donnée
- **Module** : 1 · **Type** : QCM (réponse unique) · **Langage** : pseudo-code (concepts) · **Difficulté** : F

**Énoncé.** En algorithmique, une donnée est manipulée par un algorithme. Quels sont les trois attributs qui la caractérisent ?

**Consignes.** Choisir **une seule** réponse.

**Données.**
- A. un identificateur, une valeur, un type
- B. un nom, une adresse réseau, une taille
- C. un type, un opérateur, un résultat
- D. une variable, une constante, une expression

**Réponse attendue.** A.

**Corrigé détaillé.**
- A ✔ : identificateur (le nom), valeur (le contenu), type (l'ensemble des valeurs et des opérations permises).
- B ✗ : l'adresse et la taille sont des propriétés de l'emplacement mémoire, pas les attributs définissant une donnée en algorithmique.
- C ✗ : opérateur et résultat appartiennent aux expressions.
- D ✗ : variable et constante sont deux sortes de données, pas ses attributs.

**Explication pédagogique.** Avant d'écrire quoi que ce soit, on identifie *comment s'appelle* la donnée, *quelle valeur* elle contient et *de quel type* elle est : c'est la première étape de modélisation d'un problème.

**Erreurs fréquentes.** Confondre « type » et « valeur » ; croire que le nom suffit à définir la donnée.

**Barème (/10).** Bonne réponse 10 ; autre 0.

**Critères de validation.** Réponse = A.

---

### M1-02 — Identificateurs valides en Python
- **Module** : 1 · **Type** : QCM (réponses multiples) · **Langage** : Python · **Difficulté** : F

**Énoncé.** Parmi les noms suivants, lesquels sont des noms de variables **valides** en Python ?

**Consignes.** Plusieurs réponses sont correctes.

**Données.** A. `age2` · B. `2age` · C. `mon age` · D. `_note` · E. `taux-tva` · F. `for` · G. `Prix` · H. `prix_TTC`

**Réponse attendue.** A, D, G, H.

**Corrigé détaillé.**
- A ✔ : lettres + chiffre, ne commence pas par un chiffre.
- B ✗ : commence par un chiffre.
- C ✗ : contient un espace (Python lirait deux mots).
- D ✔ : le tiret bas est autorisé, y compris en première position.
- E ✗ : le tiret est lu comme une soustraction `taux - tva`.
- F ✗ : `for` est un mot réservé.
- G ✔ : valide ; attention `Prix` et `prix` sont deux variables différentes.
- H ✔ : lettres, majuscules et tiret bas.

**Explication pédagogique.** Règles : lettres/chiffres/`_`, ne pas commencer par un chiffre, pas d'espace ni de tiret, pas de mot réservé, sensible à la casse.

**Erreurs fréquentes.** Accepter `taux-tva` ; oublier que `for` est réservé ; croire que `_` en tête est interdit.

**Barème (/10).** 2,5 points par bonne réponse cochée ; −2,5 par mauvaise case cochée (minimum 0).

**Critères de validation.** Ensemble coché = {A, D, G, H}.

---

### M1-03 — Déclarer et initialiser en C
- **Module** : 1 · **Type** : QCM (réponse unique) · **Langage** : C · **Difficulté** : F

**Énoncé.** Quelle ligne est une déclaration **valide** d'une variable entière `age` initialisée à 19 en C ?

**Données.**
- A. `int age = 19;`
- B. `age int = 19;`
- C. `int age := 19;`
- D. `int age = 19`

**Réponse attendue.** A.

**Corrigé détaillé.**
- A ✔ : type, nom, `=`, valeur, point-virgule.
- B ✗ : en C le type se place **avant** le nom.
- C ✗ : `:=` n'existe pas en C (c'est `=`).
- D ✗ : le point-virgule final manque (erreur de syntaxe ; le compilateur la signale souvent à la ligne suivante).

**Explication pédagogique.** Toute variable C est déclarée avant usage avec son type ; chaque instruction se termine par `;`.

**Erreurs fréquentes.** Oublier le `;` ; écrire le type après le nom comme en Pascal.

**Barème (/10).** 10 / 0.

**Critères de validation.** Réponse = A.

---

### M1-04 — Typage dynamique et typage statique
- **Module** : 1 · **Type** : QCM (réponses multiples) · **Langage** : Python (comparaison avec C) · **Difficulté** : I

**Énoncé.** On exécute en Python :
```python
x = 5
x = "cinq"
```
Quelles affirmations sont **vraies** ?

**Données.**
- A. Ces deux lignes s'exécutent sans erreur en Python.
- B. Après ces lignes, `x` contient la chaîne `"cinq"`.
- C. En Python, il faut écrire le type avant le nom : `int x = 5`.
- D. En C, le type d'une variable est fixé à sa déclaration et ne change plus.
- E. En C, la vérification des types se fait uniquement pendant l'exécution.

**Réponse attendue.** A, B, D.

**Corrigé détaillé.**
- A ✔ : typage dynamique, le type suit la valeur.
- B ✔ : la seconde affectation remplace la première.
- C ✗ : Python n'exige aucune déclaration de type.
- D ✔ : typage statique en C.
- E ✗ : en C la vérification se fait à la **compilation** (typage statique) ; c'est Python qui vérifie à l'exécution.

**Explication pédagogique.** Tableau 13 du cours : Python = typage dynamique, vérification à l'exécution ; C = typage statique, vérification à la compilation.

**Erreurs fréquentes.** Inverser statique/dynamique ; croire que « dynamique » signifie « sans types ».

**Barème (/10).** 3,3 par bonne réponse cochée ; −3,3 par mauvaise case cochée (min. 0).

**Critères de validation.** Ensemble coché = {A, B, D}.

---

### M1-05 — La chaîne en C
- **Module** : 1 · **Type** : QCM (réponses multiples) · **Langage** : C · **Difficulté** : I

**Énoncé.** On déclare `char nom[] = "Douala";` (avec `#include <string.h>`). Quelles affirmations sont **vraies** ?

**Données.**
- A. `sizeof(nom)` vaut 7.
- B. Le dernier élément du tableau est le caractère `'\0'`.
- C. `'A'` et `"A"` désignent exactement la même chose.
- D. `strlen(nom)` vaut 6.
- E. En C il existe un type `string` pour les chaînes.

**Réponse attendue.** A, B, D.

**Corrigé détaillé.** (vérifié à l'exécution : `sizeof(nom)` = 7)
- A ✔ : 6 lettres + `'\0'` = 7 octets.
- B ✔ : le caractère nul marque la fin de la chaîne.
- C ✗ : `'A'` est un caractère (1 octet), `"A"` est une chaîne de 2 octets (`'A'` + `'\0'`).
- D ✔ : `strlen` ne compte pas le `'\0'`.
- E ✗ : il n'y a pas de type chaîne en C ; c'est un tableau de `char`.

**Explication pédagogique.** Une chaîne de n caractères occupe n + 1 cases.

**Erreurs fréquentes.** Oublier le `'\0'` ; confondre apostrophes et guillemets.

**Barème (/10).** 3,3 par bonne réponse cochée ; −3,3 par mauvaise case cochée (min. 0).

**Critères de validation.** Ensemble coché = {A, B, D}.

---

### M1-06 — Conversions de types en Python
- **Module** : 1 · **Type** : QCM (réponses multiples) · **Langage** : Python · **Difficulté** : D

**Énoncé.** Quelles affirmations sont **vraies** ?

**Données.**
- A. `int("12") + 3` vaut `15`.
- B. `str(42) + "1"` vaut `43`.
- C. `2 + 0.5` vaut `2.5` (conversion implicite en réel).
- D. `"12" + 3` s'exécute et vaut `15`.
- E. `print(float("4"))` affiche `4.0`.

**Réponse attendue.** A, C, E.

**Corrigé détaillé.** (vérifié à l'exécution)
- A ✔ : `"12"` → entier 12, puis 15.
- B ✗ : `str(42)` est la chaîne `"42"` ; `+` concatène : `"421"`.
- C ✔ : l'entier est converti en réel avant le calcul.
- D ✗ : `TypeError: can only concatenate str (not "int") to str` ; on ne mélange pas chaîne et entier.
- E ✔ : un réel s'affiche avec sa partie décimale.

**Explication pédagogique.** `input` renvoie toujours une chaîne : toute lecture numérique impose `int(...)` ou `float(...)`.

**Erreurs fréquentes.** Croire que `+` additionne des chaînes de chiffres ; oublier que `+` concatène les chaînes.

**Barème (/10).** 3,3 par bonne réponse cochée ; −3,3 par mauvaise case cochée (min. 0).

**Critères de validation.** Ensemble coché = {A, C, E}.

---

### M1-07 — Suivre des variables en C
- **Module** : 1 · **Type** : Traçage · **Langage** : C · **Difficulté** : F

**Énoncé.**
```c
int a = 4, b;
b = a + 2;
a = b * 2;
b = a - b;
int c = a + b;
printf("%d %d %d\n", a, b, c);
```

**Consignes.** (a) Compléter la table de suivi. (b) Donner l'affichage exact.

**Données.** Table à compléter : colonnes `ligne`, `a`, `b`, `c`.

**Réponse attendue.**

| Après la ligne | a | b | c |
|---|---|---|---|
| `int a = 4, b;` | 4 | indéterminé | — |
| `b = a + 2;` | 4 | 6 | — |
| `a = b * 2;` | 12 | 6 | — |
| `b = a - b;` | 12 | 6 | — |
| `int c = a + b;` | 12 | 6 | 18 |

Affichage : `12 6 18`

**Corrigé détaillé.** `b = 4+2 = 6` ; `a = 6*2 = 12` ; `b = 12-6 = 6` ; `c = 12+6 = 18`. (Sortie vérifiée.)

**Explication pédagogique.** L'affectation lit les valeurs **actuelles** à droite, puis écrase la variable de gauche.

**Erreurs fréquentes.** Utiliser l'ancienne valeur de `a` à la ligne 3 ; oublier que `b` redevient 6 par coïncidence.

**Barème (/10).** Table : 6 (1,5 par ligne utile) ; affichage : 4.

**Critères de validation.** Table exacte et affichage `12 6 18`.

---

### M1-08 — L'échange raté
- **Module** : 1 · **Type** : Traçage · **Langage** : Python · **Difficulté** : F

**Énoncé.** Deux programmes cherchent à échanger `a` et `b`.
```python
# P1
a = 5
b = 3
a = b
b = a
print(a, b)
```
```python
# P2
a = 5
b = 3
t = a
a = b
b = t
print(a, b)
```

**Consignes.** Tracer chaque programme puis donner l'affichage.

**Réponse attendue.**

| P1 | a | b |
|---|---|---|
| départ | 5 | 3 |
| `a = b` | 3 | 3 |
| `b = a` | 3 | 3 |

Affichage P1 : `3 3`.

| P2 | t | a | b |
|---|---|---|---|
| départ | — | 5 | 3 |
| `t = a` | 5 | 5 | 3 |
| `a = b` | 5 | 3 | 3 |
| `b = t` | 5 | 3 | 5 |

Affichage P2 : `3 5`.

**Corrigé détaillé.** P1 écrase `a` avant de l'avoir sauvegardée : les deux variables finissent à 3. P2 sauvegarde d'abord `a` dans `t`.

**Explication pédagogique.** Une variable auxiliaire est nécessaire pour échanger (cours §4.4). En Python on peut aussi écrire `a, b = b, a`.

**Erreurs fréquentes.** Croire qu'`a = b` puis `b = a` « échange » ; oublier que l'ancienne valeur est perdue.

**Barème (/10).** P1 : 5 (table 3 + affichage 2) ; P2 : 5.

**Critères de validation.** Affichages `3 3` et `3 5`, tables cohérentes.

---

### M1-09 — Affectations successives
- **Module** : 1 · **Type** : Traçage · **Langage** : Python · **Difficulté** : I

**Énoncé.**
```python
x = 4
x += 3
x *= 2
x -= 5
y = x
y += x
x = y - x
print(x, y)
```

**Consignes.** Compléter la table de suivi ligne par ligne et donner l'affichage.

**Réponse attendue.**

| Ligne | x | y |
|---|---|---|
| `x = 4` | 4 | — |
| `x += 3` | 7 | — |
| `x *= 2` | 14 | — |
| `x -= 5` | 9 | — |
| `y = x` | 9 | 9 |
| `y += x` | 9 | 18 |
| `x = y - x` | 9 | 18 |

Affichage : `9 18`

**Corrigé détaillé.** `x += 3` signifie `x = x + 3`, etc. La dernière ligne donne `x = 18 − 9 = 9`. (Sortie vérifiée.)

**Explication pédagogique.** Les opérateurs `+=`, `-=`, `*=` sont des raccourcis d'affectation.

**Erreurs fréquentes.** Lire `x *= 2` comme `x = 2` ; recalculer avec la valeur initiale de `x` au lieu de la valeur courante.

**Barème (/10).** 1 par ligne (7) + affichage 3.

**Critères de validation.** Affichage `9 18` et table exacte.

---

### M1-10 — Entiers et réels en C (cast)
- **Module** : 1 · **Type** : Traçage · **Langage** : C · **Difficulté** : I

**Énoncé.**
```c
int a = 7, b = 2;
double q = (double)a / b;
int r = a / b;
double s = a / b;
double t = a / 2.0;
printf("%d %.1f %.1f %.1f\n", r, q, s, t);
```

**Consignes.** Donner la valeur de `q`, `r`, `s`, `t` puis l'affichage exact. Expliquer pourquoi `s` ne vaut pas 3,5.

**Réponse attendue.** `q = 3.5`, `r = 3`, `s = 3.0`, `t = 3.5`. Affichage : `3 3.5 3.0 3.5`.

**Corrigé détaillé.** `(double)a` convertit `a` avant la division → 3.5. `a / b` : division entière (7/2 = 3) calculée **avant** d'être rangée dans `s` : `s = 3.0`. `a / 2.0` : l'opérande réel force une division réelle. (Sortie vérifiée.)

**Explication pédagogique.** En C, le type du résultat dépend du type des opérandes, pas de la variable qui le reçoit.

**Erreurs fréquentes.** Croire que déclarer `s` en `double` suffit ; écrire `(double)(a / b)` (le cast arrive trop tard).

**Barème (/10).** 4 valeurs (4 × 1,5 = 6) + affichage 2 + explication 2.

**Critères de validation.** Valeurs correctes, affichage `3 3.5 3.0 3.5`, explication de la division entière.

---

### M1-11 — Rotation de trois variables
- **Module** : 1 · **Type** : Traçage · **Langage** : pseudo-code · **Difficulté** : I

**Énoncé.**
```
var a, b, c, t : entier
début
  a ← 5 ; b ← 8 ; c ← 2
  t ← a
  a ← b
  b ← c
  c ← t
fin
```

**Consignes.** (a) Compléter la table de suivi. (b) On applique **trois fois** de suite le bloc `t ← a ; a ← b ; b ← c ; c ← t` à partir de a=5, b=8, c=2. Donner (a, b, c) après chaque application. (c) Que remarque-t-on ?

**Réponse attendue.**

(a)
| Après | t | a | b | c |
|---|---|---|---|---|
| initialisation | — | 5 | 8 | 2 |
| `t ← a` | 5 | 5 | 8 | 2 |
| `a ← b` | 5 | 8 | 8 | 2 |
| `b ← c` | 5 | 8 | 2 | 2 |
| `c ← t` | 5 | 8 | 2 | 5 |

(b) 1re application : (8, 2, 5) · 2e : (2, 5, 8) · 3e : (5, 8, 2).
(c) Après 3 applications, on retrouve l'état initial (5, 8, 2).

**Corrigé détaillé.** 2e application : t=8, a=2, b=5, c=8 → (2, 5, 8). 3e : t=2, a=5, b=8, c=2 → (5, 8, 2). (Vérifié.)

**Explication pédagogique.** Le bloc effectue une permutation circulaire ; trois applications ramènent à l'état initial. La variable `t` joue le rôle de mémoire temporaire.

**Erreurs fréquentes.** Supprimer `t` (perte de la valeur de `a`) ; changer l'ordre des affectations.

**Barème (/10).** (a) 4 ; (b) 4 ; (c) 2.

**Critères de validation.** Tables exactes et conclusion « retour à l'état initial ».

---

### M1-12 — Échange sans variable auxiliaire (arithmétique)
- **Module** : 1 · **Type** : Traçage · **Langage** : Python · **Difficulté** : D

**Énoncé.** Deux programmes :
```python
# A : échange arithmétique
a = 7
b = 4
a = a + b
b = a - b
a = a - b
print(a, b)
```
```python
# B : variante
a = 7
b = 4
a = a + b
b = a - b
a = a + b
print(a, b)
```

**Consignes.** (a) Tracer A et B. (b) Lequel échange réellement les valeurs ? (c) Appliquer A à `a = -3`, `b = 5`. (d) Pourquoi la variante B échoue-t-elle ?

**Réponse attendue.**

| A | a | b |
|---|---|---|
| départ | 7 | 4 |
| `a = a + b` | 11 | 4 |
| `b = a - b` | 11 | 7 |
| `a = a - b` | 4 | 7 |

Affichage A : `4 7` (échange réussi).

| B | a | b |
|---|---|---|
| départ | 7 | 4 |
| `a = a + b` | 11 | 4 |
| `b = a - b` | 11 | 7 |
| `a = a + b` | 18 | 7 |

Affichage B : `18 7` (pas d'échange).
(c) `a=-3, b=5` → `a=2`, `b=-3`, `a=5` : affichage `5 -3`.
(d) B ajoute au lieu de soustraire : on obtient `(a+b)+a'` où `a'` est l'ancien `b`, pas l'ancien `a`.

**Corrigé détaillé.** Vérifié : A→`4 7`, B→`18 7`, A avec (−3,5)→`5 -3`. Invariants : après `a = a + b`, `a` mémorise la somme ; `b = a − b` retrouve l'ancien `a` ; `a = a − b` retrouve l'ancien `b`.

**Explication pédagogique.** Une suite d'affectations qui « ressemble » à un échange doit être **tracée**, pas devinée.

**Erreurs fréquentes.** Valider un algorithme sur un seul exemple ; se tromper de signe.

**Barème (/10).** Tables 6 (3+3) ; (b) 1 ; (c) 1 ; (d) 2.

**Critères de validation.** `4 7`, `18 7`, `5 -3`, explication de la différence de signe.

---

### M1-13 — Noms de variables invalides
- **Module** : 1 · **Type** : Débogage · **Langage** : Python · **Difficulté** : F

**Énoncé.** Ce code devrait afficher la somme de deux notes.
```python
2note = 15
moyenne classe = 12.5
print(2note + moyenne classe)
```

**Consignes.** Identifier les erreurs, expliquer chacune, fournir une version corrigée.

**Réponse attendue.** Deux erreurs de **syntaxe** : `2note` commence par un chiffre ; `moyenne classe` contient un espace.

**Corrigé détaillé (code corrigé).**
```python
note2 = 15
moyenne_classe = 12.5
print(note2 + moyenne_classe)
```
Affichage : `27.5` (vérifié).
- `2note → note2` : un identifiant ne commence pas par un chiffre.
- `moyenne classe → moyenne_classe` : le tiret bas remplace l'espace.

**Explication pédagogique.** Ces erreurs sont signalées **avant** l'exécution (`SyntaxError`) : le message donne la ligne fautive.

**Erreurs fréquentes.** Corriger la ligne 1 mais oublier les occurrences dans `print` ; remplacer l'espace par un tiret.

**Barème (/10).** 2 erreurs repérées (2 × 2) ; 2 corrections (2 × 2) ; code complet cohérent 2.

**Critères de validation.** Affichage `27.5` ; les trois lignes utilisent les mêmes noms.

---

### M1-14 — Saisie et type
- **Module** : 1 · **Type** : Débogage · **Langage** : Python · **Difficulté** : F

**Énoncé.**
```python
age = input("Votre age : ")
age_dans_5_ans = age + 5
print("Dans 5 ans :", age_dans_5_ans)
```
Pour la saisie `20`, on attend `Dans 5 ans : 25`.

**Consignes.** Dire quelle erreur survient, de quelle catégorie, et corriger.

**Réponse attendue.** Erreur d'**exécution** : `TypeError` — `input` renvoie une chaîne, on ne peut pas additionner une chaîne et un entier.

**Corrigé détaillé.**
```python
age = int(input("Votre age : "))
age_dans_5_ans = age + 5
print("Dans 5 ans :", age_dans_5_ans)
```
Affichage pour 20 : `Dans 5 ans : 25`.

**Explication pédagogique.** `input` renvoie **toujours** une chaîne ; toute lecture numérique impose une conversion.

**Erreurs fréquentes.** Écrire `int(age + 5)` (l'erreur subsiste) ; convertir seulement au moment du `print`.

**Barème (/10).** Catégorie 2 ; cause 3 ; correction 5.

**Critères de validation.** Le code corrigé affiche `Dans 5 ans : 25` pour la saisie 20.

---

### M1-15 — Moyenne de trois notes en C
- **Module** : 1 · **Type** : Débogage · **Langage** : C · **Difficulté** : I

**Énoncé.** Le programme devrait afficher `Moyenne = 12.33` pour les notes 12, 15 et 10.
```c
#include <stdio.h>
int main(void)
{
    int total;
    int a = 12, b = 15, c = 10
    total = total + a + b + c;
    double moyenne = total / 3;
    printf("Moyenne = %.2f\n", moyenne);
    return 0;
}
```

**Consignes.** Relever **trois** erreurs, donner leur catégorie, corriger.

**Réponse attendue.**
1. `c = 10` sans `;` — **syntaxe** (le compilateur signale souvent l'erreur sur la ligne suivante).
2. `total` n'est pas initialisée — **logique** (valeur indéterminée).
3. `total / 3` est une division entière (37/3 = 12) — **logique**.

**Corrigé détaillé.**
```c
#include <stdio.h>
int main(void)
{
    int a = 12, b = 15, c = 10;
    int total = 0;
    total = total + a + b + c;
    double moyenne = (double)total / 3;
    printf("Moyenne = %.2f\n", moyenne);
    return 0;
}
```
Sortie vérifiée : `Moyenne = 12.33`.

**Explication pédagogique.** Règle d'or : toujours initialiser ; en C, un cast avant la division évite la troncature.

**Erreurs fréquentes.** Écrire `(double)(total / 3)` ; initialiser `total` à 1 ; croire que déclarer `moyenne` en `double` règle la division.

**Barème (/10).** 3 erreurs × 2 (repérage + catégorie) = 6 ; correction complète 4.

**Critères de validation.** Code corrigé compile sans erreur et affiche `Moyenne = 12.33`.

---

### M1-16 — `scanf` et formats
- **Module** : 1 · **Type** : Débogage · **Langage** : C · **Difficulté** : I

**Énoncé.**
```c
#include <stdio.h>
int main(void)
{
    int age;
    double taille;
    printf("Age : ");
    scanf("%d", age);
    printf("Taille (m) : ");
    scanf("%f", &taille);
    printf("%s a %d ans et mesure %d m\n", "Ada", age, taille);
    return 0;
}
```
Pour les saisies `36` et `1.65`, on attend `Ada a 36 ans et mesure 1.65 m`.

**Consignes.** Trouver **trois** erreurs, les expliquer, corriger.

**Réponse attendue.**
1. `scanf("%d", age)` : il manque `&` — exécution (plantage probable).
2. `scanf("%f", &taille)` : `taille` est un `double`, il faut `%lf`.
3. `printf("... %d m", taille)` : `%d` pour un `double` — affichage absurde ; il faut `%.2f`.

**Corrigé détaillé.**
```c
scanf("%d", &age);
scanf("%lf", &taille);
printf("%s a %d ans et mesure %.2f m\n", "Ada", age, taille);
```
Sortie vérifiée : `Ada a 36 ans et mesure 1.65 m`. Le compilateur avec `-Wall` signale bien les erreurs 1 et 2 (vérifié).

**Explication pédagogique.** `scanf` écrit à une **adresse** (`&`) ; `%lf` en lecture pour `double`, `%f` en affichage (le `%.2f` fixe les décimales).

**Erreurs fréquentes.** Oublier `&` ; mettre `%f` en lecture d'un `double` ; croire que le compilateur arrête toujours le programme.

**Barème (/10).** 3 erreurs × 2 = 6 ; version corrigée 4.

**Critères de validation.** Trois corrections présentes ; sortie `Ada a 36 ans et mesure 1.65 m`.

---

### M1-17 — Algorithme de moyenne : trois fautes
- **Module** : 1 · **Type** : Débogage · **Langage** : pseudo-code · **Difficulté** : D

**Énoncé.** L'algorithme doit calculer la moyenne de 3 notes.
```
Algorithme Moyenne3
constante NB = 3
var n1, n2, n3, somme : entier
var moyenne : entier
début
  Lire(n1, n2, n3)
  somme ← somme + n1 + n2 + n3
  NB ← 4
  moyenne ← somme / NB
  Écrire(moyenne)
fin
```

**Consignes.** Identifier trois erreurs de conception, les corriger, puis donner le résultat pour 12, 15, 10.

**Réponse attendue.**
1. `somme` utilisée sans initialisation.
2. Une **constante** est modifiée (`NB ← 4`), ce qui est interdit.
3. `moyenne` est déclarée `entier` : une moyenne est un **réel**.

**Corrigé détaillé.**
```
Algorithme Moyenne3
constante NB = 3
var n1, n2, n3, somme : entier
var moyenne : réel
début
  Lire(n1, n2, n3)
  somme ← n1 + n2 + n3
  moyenne ← somme / NB
  Écrire(moyenne)
fin
```
Pour 12, 15, 10 : `somme = 37`, `moyenne ≈ 12,33`. (Alternative acceptée : `somme ← 0` avant d'additionner.)

**Explication pédagogique.** Spécification : la précondition impose des notes ; la postcondition `moyenne = somme/NB` exige un type réel. Une constante est fixée une fois pour toutes (cours §4.2).

**Erreurs fréquentes.** Corriger `somme` mais laisser le type `entier` ; remplacer `NB ← 4` par `NB ← 3`.

**Barème (/10).** 3 erreurs × 2 = 6 ; version corrigée 2 ; résultat 2.

**Critères de validation.** `somme` initialisée, aucune affectation à `NB`, `moyenne : réel`.

---

### M1-18 — Facture TTC : les erreurs en cascade
- **Module** : 1 · **Type** : Débogage · **Langage** : Python · **Difficulté** : D

**Énoncé.** Pour le prix HT `1000`, on attend `Prix TTC : 1192.50`.
```python
prix_ht = input("Prix HT : ")
TVA = 0.1925
prix_ttc = prix_ht * (1 + TVA)
print("Prix TTC : " + prix_ttc)
TVA = 0.2
```

**Consignes.** Trouver les erreurs **dans l'ordre où elles se manifestent**, corriger, donner l'affichage.

**Réponse attendue.**
1. Ligne 3 : `TypeError: can't multiply sequence by non-int of type 'float'` — `prix_ht` est une chaîne.
2. Ligne 4 : `TypeError: can only concatenate str (not "float") to str`.
3. Ligne 5 : modification d'une constante (logique/convention) — inutile et dangereuse.

**Corrigé détaillé.**
```python
prix_ht = float(input("Prix HT : "))
TVA = 0.1925
prix_ttc = prix_ht * (1 + TVA)
print(f"Prix TTC : {prix_ttc:.2f}")
```
Affichage : `Prix TTC : 1192.50` (vérifié). Les messages d'erreur ont été vérifiés à l'exécution.

**Explication pédagogique.** Corriger la 1re erreur révèle la 2e : on lit les messages dans l'ordre. Une constante nommée (`TVA`) n'est pas réaffectée.

**Erreurs fréquentes.** Convertir uniquement au `print` ; écrire `str(prix_ttc)` sans formater ; oublier `:.2f`.

**Barème (/10).** 3 erreurs × 2 = 6 ; code corrigé 3 ; affichage 1.

**Critères de validation.** Entrée 1000 → `Prix TTC : 1192.50` ; pas de `TVA = 0.2`.

---

### M1-19 — Lire et afficher une identité
- **Module** : 1 · **Type** : Code à compléter · **Langage** : Python · **Difficulté** : F

**Énoncé.** Compléter les quatre trous `____` pour lire un nom et un âge puis afficher « Ada a 36 ans ».
```python
nom = ____("Votre nom : ")
age = ____(input("Votre age : "))
print(f"{____} a {____} ans")
```

**Données.** Entrées : `Ada` puis `36`.

**Réponse attendue.** `input` · `int` · `nom` · `age`. Affichage : `Ada a 36 ans`.

**Corrigé détaillé.** 1er trou : `input` (lecture d'une chaîne). 2e : `int` (conversion). Dans la f-string, les noms des variables vont entre accolades. (Vérifié.)

**Explication pédagogique.** Entrée → traitement (conversion) → sortie.

**Erreurs fréquentes.** Mettre `str` au lieu de `int` ; écrire `{"nom"}` (affiche le mot « nom »).

**Barème (/10).** 2,5 par trou.

**Critères de validation.** Le programme complété donne `Ada a 36 ans` pour (Ada, 36) et `Mbarga a 18 ans` pour (Mbarga, 18).

---

### M1-20 — Moyenne en C : types et cast
- **Module** : 1 · **Type** : Code à compléter · **Langage** : C · **Difficulté** : F

**Énoncé.** Compléter les quatre trous pour obtenir `Moyenne = 12.33`.
```c
#include <stdio.h>
#define NB_NOTES 3
int main(void)
{
    ____ total = 0;
    ____ moyenne;
    total = 12 + 15 + 10;
    moyenne = ____ total / NB_NOTES;
    printf("Moyenne = %____\n", moyenne);
    return 0;
}
```

**Réponse attendue.** `int` · `double` · `(double)` · `.2f`.

**Corrigé détaillé.** `total` est un entier ; `moyenne` doit être un réel ; le cast `(double)` évite la division entière (37/3 = 12) ; `%.2f` affiche deux décimales. Sortie vérifiée : `Moyenne = 12.33`.

**Explication pédagogique.** `#define` nomme une constante sans la typer ; le format de `printf` doit correspondre au type.

**Erreurs fréquentes.** `%d` pour un `double` ; cast placé après la division.

**Barème (/10).** 2,5 par trou.

**Critères de validation.** Les quatre blancs corrects donnent la sortie attendue.

---

### M1-21 — Prix TTC en pseudo-code
- **Module** : 1 · **Type** : Code à compléter · **Langage** : pseudo-code · **Difficulté** : F

**Énoncé.** Compléter l'algorithme qui lit un prix hors taxe et affiche le prix TTC.
```
Algorithme PrixTTC
constante TVA = 0,1925
var prixHT, prixTTC : ____
début
  Écrire("Prix hors taxe ?")
  ____(prixHT)
  prixTTC ____ prixHT * (1 + TVA)
  ____("Prix TTC : ", prixTTC)
fin
```

**Réponse attendue.** `réel` · `Lire` · `←` · `Écrire`. Pour `prixHT = 1000` : `prixTTC = 1192,5`.

**Corrigé détaillé.** Un prix est un réel ; `Lire` reçoit la saisie ; l'affectation se note `←` (pas `=`) ; `Écrire` affiche. Calcul : 1000 × 1,1925 = 1192,5.

**Explication pédagogique.** Structure du cours : en-tête, déclarations, corps entre `début` et `fin`.

**Erreurs fréquentes.** Déclarer `prixHT` entier ; écrire `=` à la place de `←`.

**Barème (/10).** 2 par trou (8) + calcul 2.

**Critères de validation.** Quatre blancs corrects + résultat 1192,5.

---

### M1-22 — Booléen et longueur d'une chaîne
- **Module** : 1 · **Type** : Code à compléter · **Langage** : Python · **Difficulté** : I

**Énoncé.** Compléter les trois trous.
```python
nom = "Mbarga"
age = int(input("Age : "))
majeur = age ____ 18
print("Nom :", nom, "- longueur :", ____(nom))
print("Majeur :", ____)
```

**Données.** Pour l'entrée `17` : sortie attendue
```
Nom : Mbarga - longueur : 6
Majeur : False
```

**Réponse attendue.** `>=` · `len` · `majeur`.

**Corrigé détaillé.** Majeur ⇔ âge ≥ 18 (donc 18 est majeur) ; `len` donne le nombre de caractères ; `majeur` contient un booléen `True`/`False`. Tests vérifiés : 17 → `False`, 18 → `True`, 20 → `True`.

**Explication pédagogique.** Une comparaison produit un booléen, que l'on peut ranger dans une variable.

**Erreurs fréquentes.** Écrire `>` au lieu de `>=` (18 deviendrait mineur) ; écrire `"majeur"` (la chaîne) au lieu de la variable.

**Barème (/10).** 3 + 3 + 3 ; sortie complète 1.

**Critères de validation.** Les trois blancs corrects et les trois entrées 17/18/20 donnent la sortie attendue.

---

### M1-23 — Fiche étudiant
- **Module** : 1 · **Type** : Programme complet (Pyodide) · **Langage** : Python · **Difficulté** : F

**Énoncé.** Écrire un programme qui lit le **nom**, l'**âge** et la **moyenne** d'un étudiant, puis affiche une phrase de présentation.

**Consignes.**
- Entrées (3 lignes) : nom (chaîne), âge (entier), moyenne (réel).
- Sortie (une ligne) : `<nom> a <age> ans et une moyenne de <moyenne avec 2 décimales>`.
- Aucune bibliothèque externe.

**Données.** Entrées via `input()`.

**Solution de référence.**
```python
nom = input()
age = int(input())
moyenne = float(input())
print(f"{nom} a {age} ans et une moyenne de {moyenne:.2f}")
```

**Tests visibles.**
| Entrée | Sortie attendue |
|---|---|
| `Ndongo` / `20` / `13.5` | `Ndongo a 20 ans et une moyenne de 13.50` |
| `Ada` / `36` / `10` | `Ada a 36 ans et une moyenne de 10.00` |

**Tests cachés (cas limites).**
| Entrée | Sortie attendue |
|---|---|
| `Mbarga` / `18` / `0` | `Mbarga a 18 ans et une moyenne de 0.00` |
| `Fotso` / `19` / `17.256` | `Fotso a 19 ans et une moyenne de 17.26` |
| `Tchoumi` / `21` / `20` | `Tchoumi a 21 ans et une moyenne de 20.00` |

(Toutes les sorties ont été calculées par exécution de la solution de référence.)

**Corrigé détaillé.** Lire en chaînes, convertir (`int`, `float`), afficher avec une f-string et le format `:.2f`.

**Explication pédagogique.** Premier programme complet entrée–traitement–sortie.

**Erreurs fréquentes.** Oublier `float` (une moyenne `13.5` en chaîne ne se formate pas avec `:.2f` → `ValueError`) ; messages d'invite dans `input("...")` qui polluent la sortie testée (**recommandation plateforme** : ne pas mettre d'invite).

**Barème (/10).** Tests visibles 4 ; tests cachés 6 (2 + 2 + 2).

**Critères de validation.** 5 tests passés ; exécution sans exception ; comparaison exacte après suppression des espaces finaux.

---

### M1-24 — Facture simple
- **Module** : 1 · **Type** : Programme complet (Pyodide) · **Langage** : Python · **Difficulté** : I

**Énoncé.** Une boutique de Yaoundé établit une facture. Écrire un programme qui lit : la désignation (chaîne), le prix unitaire HT en FCFA (réel), la quantité (entier), le taux de remise en % (réel). Le programme calcule et affiche la facture. TVA : constante `TVA = 0.1925`.

**Consignes.** Calculs : brut = prix × quantité ; remise = brut × taux / 100 ; net HT = brut − remise ; tva = net HT × TVA ; TTC = net HT + tva. Format de sortie (6 lignes, 2 décimales) :
```
Article : <désignation>
Montant brut : <brut> FCFA
Remise : <remise> FCFA
Net HT : <net> FCFA
TVA (19.25%) : <tva> FCFA
Net a payer TTC : <ttc> FCFA
```

**Solution de référence.**
```python
TVA = 0.1925
designation = input()
prix = float(input())
quantite = int(input())
taux = float(input())

brut = prix * quantite
remise = brut * taux / 100
net = brut - remise
tva = net * TVA
ttc = net + tva

print(f"Article : {designation}")
print(f"Montant brut : {brut:.2f} FCFA")
print(f"Remise : {remise:.2f} FCFA")
print(f"Net HT : {net:.2f} FCFA")
print(f"TVA (19.25%) : {tva:.2f} FCFA")
print(f"Net a payer TTC : {ttc:.2f} FCFA")
```

**Tests visibles.**
| Entrée (désignation / prix / quantité / remise) | Sortie attendue |
|---|---|
| `Cahier` / `500` / `10` / `10` | `Article : Cahier` · `Montant brut : 5000.00 FCFA` · `Remise : 500.00 FCFA` · `Net HT : 4500.00 FCFA` · `TVA (19.25%) : 866.25 FCFA` · `Net a payer TTC : 5366.25 FCFA` |
| `Stylo` / `150` / `4` / `0` | brut `600.00` · remise `0.00` · net `600.00` · TVA `115.50` · TTC `715.50` |

**Tests cachés.**
| Entrée | Valeurs attendues (brut / remise / net / TVA / TTC) |
|---|---|
| `Ordinateur` / `250000` / `2` / `5.5` | `500000.00` / `27500.00` / `472500.00` / `90956.25` / `563456.25` |
| `Eau` / `0` / `5` / `0` | `0.00` / `0.00` / `0.00` / `0.00` / `0.00` |
| `Riz` / `12500` / `0` / `20` | `0.00` / `0.00` / `0.00` / `0.00` / `0.00` |
| `Savon` / `333` / `3` / `15` | `999.00` / `149.85` / `849.15` / `163.46` / `1012.61` |

(Valeurs calculées par exécution ; **recommandation** : comparaison des nombres avec tolérance 0,01 pour éviter les différences d'arrondi selon l'ordre des opérations.)

**Corrigé détaillé.** Conversion des quatre entrées, cinq affectations successives, affichage formaté. Prix ou quantité nuls donnent une facture à zéro sans erreur (pas de division).

**Explication pédagogique.** Exercice de modélisation : on nomme chaque quantité intermédiaire (brut, remise, net, tva, ttc) au lieu d'écrire une seule formule.

**Erreurs fréquentes.** Oublier de diviser par 100 ; appliquer la TVA sur le brut au lieu du net ; mélanger `int` et `float` pour la quantité.

**Barème (/10).** Visibles 3 ; cachés 7 (1,75 par test).

**Critères de validation.** 6 tests passés ; format des 6 lignes respecté.

---

### M1-25 — Inventaire d'une boutique
- **Module** : 1 · **Type** : Programme complet (Pyodide) · **Langage** : Python · **Difficulté** : D

**Énoncé.** Écrire un programme qui lit le nom d'un produit, la quantité en stock (entier), le prix unitaire (réel, FCFA) et le seuil de réapprovisionnement (entier). Il affiche la valeur du stock et indique par un **booléen** s'il faut réapprovisionner (quantité **strictement inférieure** au seuil).

**Consignes.** Format exact (3 lignes) :
```
Produit : <nom>
Valeur du stock : <quantité × prix, 2 décimales> FCFA
A reapprovisionner : <True ou False>
```

**Solution de référence.**
```python
produit = input()
quantite = int(input())
prix = float(input())
seuil = int(input())

valeur = quantite * prix
a_commander = quantite < seuil

print(f"Produit : {produit}")
print(f"Valeur du stock : {valeur:.2f} FCFA")
print(f"A reapprovisionner : {a_commander}")
```

**Tests visibles.**
| Entrée (produit / quantité / prix / seuil) | Sortie attendue |
|---|---|
| `Savon` / `48` / `100` / `20` | `Produit : Savon` · `Valeur du stock : 4800.00 FCFA` · `A reapprovisionner : False` |
| `Riz` / `5` / `12500` / `10` | `Valeur du stock : 62500.00 FCFA` · `A reapprovisionner : True` |

**Tests cachés (cas limites).**
| Entrée | Valeur / booléen |
|---|---|
| `Sucre` / `0` / `800` / `10` | `0.00` / `True` |
| `Huile` / `10` / `1500` / `10` | `15000.00` / `False` (quantité = seuil → pas de commande) |
| `Sel` / `12` / `50.5` / `10` | `606.00` / `False` |

(Toutes les sorties ont été calculées par exécution.)

**Corrigé détaillé.** Le booléen est le résultat direct de la comparaison `quantite < seuil` ; la f-string affiche `True`/`False` (majuscule initiale).

**Explication pédagogique.** Combine quatre types (str, int, float, bool) et une comparaison stockée dans une variable ; le cas `quantité = seuil` teste la compréhension de « strictement ».

**Erreurs fréquentes.** Écrire `<=` ; écrire `"Oui"`/`"Non"` au lieu du booléen ; oublier la conversion `int(input())`.

**Barème (/10).** Visibles 4 ; cachés 6 (2 par test).

**Critères de validation.** 5 tests passés ; booléen affiché avec majuscule.

---

### M1-26 — Ordonner un algorithme
- **Module** : 1 · **Type** : Construction d'algorithme · **Langage** : pseudo-code · **Difficulté** : F

**Énoncé.** Les lignes de l'algorithme `AireRectangle` ont été mélangées. Les remettre dans le bon ordre.

**Données.**
- A. `Écrire("Aire = ", aire)`
- B. `début`
- C. `aire ← L × l`
- D. `Lire(L, l)`
- E. `var L, l, aire : réel`
- F. `fin`

**Réponse attendue.** `Algorithme AireRectangle` → E → B → D → C → A → F.

**Corrigé détaillé.**
```
Algorithme AireRectangle
var L, l, aire : réel
début
  Lire(L, l)
  aire ← L × l
  Écrire("Aire = ", aire)
fin
```
On déclare (E), on ouvre le corps (B), on lit (D), on calcule (C), on affiche (A), on ferme (F).

**Explication pédagogique.** Schéma général : en-tête → déclarations → `début` → entrées → traitements → sorties → `fin`.

**Erreurs fréquentes.** Calculer avant de lire ; déclarer après `début`.

**Barème (/10).** 10 si ordre exact ; sinon 1,7 par ligne bien placée (max 8).

**Critères de validation.** Ordre E, B, D, C, A, F.

---

### M1-27 — Choisir les types en C
- **Module** : 1 · **Type** : Construction d'algorithme (modélisation des données) · **Langage** : C · **Difficulté** : I

**Énoncé.** Pour gérer la fiche d'un étudiant, on veut représenter en C : son âge, sa moyenne, l'initiale de son prénom, son nom (30 lettres au plus), un indicateur « admis », et le taux de TVA 0,1925 qui ne doit jamais changer.

**Consignes.** Écrire les déclarations C (types, tailles, `const`/`#define`, en-têtes éventuels) et justifier chaque choix.

**Réponse attendue.**
```c
#include <stdbool.h>

int age;
double moyenne;
char initiale;
char nom[31];       /* 30 lettres + '\0' */
bool admis;
const double TVA = 0.1925;   /* ou : #define TVA 0.1925 */
```

**Corrigé détaillé.** Âge → `int` ; moyenne → `double` (réel) ; initiale → `char` (un caractère, entre apostrophes) ; nom → tableau de 31 `char` (30 + `'\0'`, vérifié : `sizeof(nom) = 31`) ; admis → `bool` (via `<stdbool.h>`) ; TVA → `const` (le compilateur interdit toute modification) ou `#define`.

**Explication pédagogique.** Choisir le type, c'est choisir l'ensemble des valeurs et les opérations permises ; une chaîne de n lettres occupe n + 1 cases.

**Erreurs fréquentes.** `char nom[30]` (pas de place pour `'\0'`) ; `char nom` (un seul caractère) ; `int moyenne` (perte des décimales).

**Barème (/10).** 6 déclarations × 1,5 (max 9) + justification 1.

**Critères de validation.** Types corrects ; taille du nom ≥ 31 ; constante protégée.

---

### M1-28 — Remettre un programme Python en ordre
- **Module** : 1 · **Type** : Construction d'algorithme · **Langage** : Python · **Difficulté** : I

**Énoncé.** On veut lire un prix HT et afficher le prix TTC avec 2 décimales. Voici cinq lignes mélangées, dont **une** est un intrus à écarter.

**Données.**
- A. `print(f"Prix TTC : {ttc:.2f}")`
- B. `TVA = 0.1925`
- C. `ht = float(input("Prix HT : "))`
- D. `ttc = ht * (1 + TVA)`
- E. `ht = input("Prix HT : ")`

**Consignes.** Donner le programme ordonné et nommer l'intrus.

**Réponse attendue.** Ordre : B, C, D, A (ou C, B, D, A). Intrus : E.

**Corrigé détaillé.**
```python
TVA = 0.1925
ht = float(input("Prix HT : "))
ttc = ht * (1 + TVA)
print(f"Prix TTC : {ttc:.2f}")
```
E laisse `ht` en chaîne : le calcul `D` provoquerait un `TypeError`. `TVA` et `ht` doivent être définis avant D ; A vient en dernier. Pour 1000 : `Prix TTC : 1192.50`.

**Explication pédagogique.** Une variable doit recevoir sa valeur **avant** d'être utilisée.

**Erreurs fréquentes.** Placer D avant C ; garder E.

**Barème (/10).** Ordre 6 ; intrus 3 ; justification 1.

**Critères de validation.** B et C avant D, A en dernier, E écarté.

---

### M1-29 — Remettre un programme C en ordre
- **Module** : 1 · **Type** : Construction d'algorithme · **Langage** : C · **Difficulté** : I

**Énoncé.** Reconstituer un programme C qui lit deux entiers et affiche leur somme. Parmi les lignes, **deux** sont des intrus.

**Données.**
- 1. `printf("Somme = %d\n", somme);`
- 2. `int main(void)`
- 3. `scanf("%d %d", a, b);`
- 4. `#include <stdio.h>`
- 5. `int a, b, somme;`
- 6. `{`
- 7. `scanf("%d %d", &a, &b);`
- 8. `somme == a + b;`
- 9. `return 0;`
- 10. `}`
- 11. `somme = a + b;`

**Réponse attendue.** Ordre : 4, 2, 6, 5, 7, 11, 1, 9, 10. Intrus : 3 et 8.

**Corrigé détaillé.**
```c
#include <stdio.h>
int main(void)
{
    int a, b, somme;
    scanf("%d %d", &a, &b);
    somme = a + b;
    printf("Somme = %d\n", somme);
    return 0;
}
```
- 3 : `&` manquant → plantage.
- 8 : `==` compare au lieu d'affecter ; `somme` ne serait pas calculée.

**Explication pédagogique.** `#include` d'abord, `main` ensuite, déclarations, lecture, calcul, affichage, `return 0`.

**Erreurs fréquentes.** Garder la ligne 3 ; placer le `printf` avant le calcul.

**Barème (/10).** Ordre 6 ; deux intrus 4 (2 × 2).

**Critères de validation.** Séquence correcte et intrus 3 et 8 identifiés.

---

### M1-30 — Convertir FCFA en euros : de la spécification au code
- **Module** : 1 · **Type** : Construction d'algorithme · **Langage** : pseudo-code (puis traduction Python et C) · **Difficulté** : D

**Énoncé.** Un commerçant souhaite convertir un montant en FCFA en euros. La parité officielle est fixe : **1 euro = 655,957 FCFA**.

**Consignes.**
1. Spécifier le problème : données, constantes, résultat, types.
2. Écrire l'algorithme en pseudo-code (notation du cours).
3. Le traduire en Python puis en C.
4. Donner trois jeux d'essai avec leurs résultats.

**Réponse attendue.**

1. **Spécification.** Entrée : `montantFCFA` (réel, ≥ 0). Constante : `TAUX = 655,957`. Sortie : `montantEUR` (réel) avec `montantEUR = montantFCFA / TAUX`.

2. **Pseudo-code.**
```
Algorithme ConversionEuro
constante TAUX = 655,957
var montantFCFA, montantEUR : réel
début
  Écrire("Montant en FCFA ?")
  Lire(montantFCFA)
  montantEUR ← montantFCFA / TAUX
  Écrire("Montant en euros : ", montantEUR)
fin
```

3. **Python.**
```python
TAUX = 655.957
montant_fcfa = float(input("Montant en FCFA : "))
montant_eur = montant_fcfa / TAUX
print(f"Montant en euros : {montant_eur:.2f}")
```
**C.**
```c
#include <stdio.h>
#define TAUX 655.957
int main(void)
{
    double montant_fcfa, montant_eur;
    printf("Montant en FCFA : ");
    scanf("%lf", &montant_fcfa);
    montant_eur = montant_fcfa / TAUX;
    printf("Montant en euros : %.2f\n", montant_eur);
    return 0;
}
```

4. **Jeux d'essai** (calculés) :
| Entrée | Sortie |
|---|---|
| `100000` | `152.45` |
| `655957` | `1000.00` |
| `0` | `0.00` |
| `1500.5` | `2.29` |

**Corrigé détaillé.** Un montant peut avoir des décimales : `réel` / `double` (pas d'entier). Le taux est une constante nommée : `const`/`#define` en C, majuscules en Python. En C, `scanf` demande `%lf` et `&`. Le cas 655957 → exactement 1000,00 sert de vérification.

**Explication pédagogique.** Parcours complet : comprendre → spécifier → écrire l'algorithme → traduire → tester.

**Erreurs fréquentes.** Typer le montant en entier ; oublier `&` ou `%lf` en C ; diviser par 655 (taux tronqué) ; écrire le taux avec une virgule dans le code Python/C (`655,957` n'est pas un réel valide).

**Barème (/10).** Spécification 2 ; pseudo-code 3 ; Python 2 ; C 2 ; jeux d'essai 1.

**Critères de validation.** Types réels ; constante nommée ; `TAUX` avec point en Python/C ; résultats des quatre jeux d'essai exacts.

---

## 4. Contrôle qualité du lot 1

| Contrôle | Résultat |
|---|---|
| Nombre d'exercices | **30** (M1-01 à M1-30) ✔ |
| Types | QCM 6 · Traçage 6 · Débogage 6 · À compléter 4 · Programme complet 3 · Construction 5 ✔ |
| Difficultés | F 12 · I 12 · D 6 ✔ |
| Langages | Python 15 · C 9 · pseudo-code 6 (50/30/20) ✔ |
| Exercices C exécutés sur la plateforme ? | Non : QCM, traçage, débogage, compléter, construction uniquement ✔ |
| Sorties Python/C vérifiées par exécution | Traçages 07–12 ; débogages 13–18 ; compléments 19–22 ; programmes complets 23–25 ; conversion 30 ✔ |
| Programmes complets Pyodide | 3 exercices, solution de référence + tests visibles + tests cachés + cas limites (0, égalité, arrondi) ✔ |
| Bibliothèques externes | Aucune ✔ |
| QCM : réponses unique/multiples indiquées + explication de chaque option | ✔ |
| Notions hors programme | Aucune ✔ |
| Anticipations tolérées | `len` (M1-22) ; comparaison `<` et `>=` (M1-22, M1-25) ; division (M1-10, 15, 20, 24) : utilisées comme outils, travaillées en détail aux modules 2–3 |
| Exercices redondants | L'échange de variables est abordé 3 fois sous des angles différents (M1-08 erreur classique, M1-11 permutation à 3, M1-12 échange arithmétique) ✔ |

### Compteurs cumulatifs après le lot 1

| | QCM | Traçage | Débogage | Compléter | Prog. complet | Construction | Total |
|---|---|---|---|---|---|---|---|
| Réalisé | 6 | 6 | 6 | 4 | 3 | 5 | **30 / 240** |
| Restant | 42 | 42 | 42 | 32 | 21 | 31 | **210** |

**Prochain lot proposé : Module 2 — Opérateurs et expressions (20 exercices).**
