# ALGO QUEST — Rapport de validation de la banque d'exercices

**Version de la banque :** 1.0.0 · **Date de génération :** 2026-11-28 · **Cours :** INF111 — Introduction à l'algorithmique et à la programmation (L1, Cameroun)

## 1. Vue d'ensemble

| Quantité | Valeur |
|---|---|
| Exercices de progression obligatoire | **240** |
| Défis transversaux | **30** |
| Total de la banque | **270** |
| Points (obligatoires) | /10 par exercice · (défis) /20 |

## 2. Répartition des 240 exercices obligatoires

### 2.1 Par type

| Type | Produit | Attendu | Statut |
|---|---|---|---|
| QCM | 48 | 48 | ✅ |
| Traçage | 48 | 48 | ✅ |
| Débogage | 48 | 48 | ✅ |
| Code à compléter | 36 | 36 | ✅ |
| Programme complet (Pyodide) | 24 | 24 | ✅ |
| Construction d'algorithme | 36 | 36 | ✅ |
| **Total** | **240** | **240** | ✅ |

### 2.2 Par langage (objectif 50 % / 30 % / 20 %)

| Langage | Produit | Attendu | Part | Statut |
|---|---|---|---|---|
| python | 120 | 120 | 50 % | ✅ |
| c | 72 | 72 | 30 % | ✅ |
| algorithmique | 48 | 48 | 20 % | ✅ |

### 2.3 Par module

| Module | Produit | Attendu | Statut |
|---|---|---|---|
| variables | 30 | 30 | ✅ |
| operators | 20 | 20 | ✅ |
| conditions | 30 | 30 | ✅ |
| loops | 30 | 30 | ✅ |
| functions | 10 | 10 | ✅ |
| arrays | 40 | 40 | ✅ |
| searching | 20 | 20 | ✅ |
| sorting | 20 | 20 | ✅ |
| strings | 20 | 20 | ✅ |
| stacks_queues | 20 | 20 | ✅ |

### 2.4 Par difficulté

| Difficulté | Nombre | Part |
|---|---|---|
| easy | 96 | 40 % |
| medium | 100 | 42 % |
| hard | 44 | 18 % |

## 3. Les 30 défis transversaux

| Type | Nombre | Difficulté | Nombre |
|---|---|---|---|
| coding (programmes exécutables) | 23 | easy | 8 |
| trace | 3 | medium | 14 |
| debug | 2 | hard | 8 |
| algorithm_construction | 2 | | |

## 4. Vérifications structurelles

- ✅ Tous les fichiers JSON sont syntaxiquement valides (12 fichiers).
- ✅ courses.json et manifest.json présents et référencés.
- ✅ Exactement 240 exercices obligatoires.
- ✅ Exactement 30 défis transversaux.
- ✅ Type mcq : 48 (attendu 48)
- ✅ Type trace : 48 (attendu 48)
- ✅ Type debug : 48 (attendu 48)
- ✅ Type code_completion : 36 (attendu 36)
- ✅ Type coding : 24 (attendu 24)
- ✅ Type algorithm_construction : 36 (attendu 36)
- ✅ Langage python : 120 (attendu 120)
- ✅ Langage c : 72 (attendu 72)
- ✅ Langage algorithmique : 48 (attendu 48)
- ✅ Module variables : 30 (attendu 30)
- ✅ Module operators : 20 (attendu 20)
- ✅ Module conditions : 30 (attendu 30)
- ✅ Module loops : 30 (attendu 30)
- ✅ Module functions : 10 (attendu 10)
- ✅ Module arrays : 40 (attendu 40)
- ✅ Module searching : 20 (attendu 20)
- ✅ Module sorting : 20 (attendu 20)
- ✅ Module strings : 20 (attendu 20)
- ✅ Module stacks_queues : 20 (attendu 20)
- ✅ Les 23 défis exécutables sont en Python (Pyodide) ; les défis de traçage/débogage/conception complètent la série.
- ✅ Barème des défis : 20 points chacun.

## 5. Vérifications dynamiques (exécution réelle)

**202 / 202 vérifications dynamiques réussies.** Chaque programme Python affiché ou solution de référence a été exécuté (Python 3) et chaque code C vérifié a été compilé avec gcc -Wall puis exécuté. Les solutions des exercices « programme complet » ont été confrontées à **tous** leurs tests, y compris cachés.

Aucun échec : toutes les sorties annoncées et tous les jeux de tests correspondent aux solutions de référence.

## 6. Problèmes signalés

**Aucun problème bloquant ni mineur détecté.**

## 7. Conventions retenues (à rappeler aux étudiants)

- **Indices des tableaux : 0** (premier élément T[0]) — décision prise devant la divergence entre supports.
- **Pseudo-code** : notation du cours Etoundi Tsanga (←, Lire, Écrire, si…alors…sinon si…fin si, pour…faire…fin pour, tant que…faire…fin tant que, div, mod).
- **Entrées/sorties des programmes Python** : input() sans message d'invite (ne pas polluer la sortie testée) ; sorties comparées après suppression des espaces en fin de ligne ; casse ignorée pour les réponses saisies.
- **TVA camerounaise** : 0,1925 (19,25 %) utilisée dans les factures.
- **Réponses auto-corrigées** : QCM (choix), sous-questions à réponse exacte (traçage, débogage, conception), trous avec variantes acceptées (code à compléter), remise en ordre (construction), tests entrée/sortie (programmes).
- Le pseudo-code du tri fusion du support Atsa est incomplet (lignes de tri à bulles) : le module 8 s'appuie sur les principes, pas sur ce pseudo-code ; la récursivité et les TAD s'appuient sur le support complet Etoundi Tsanga.
