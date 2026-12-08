# ALGO QUEST

Application web d'entraînement en algorithmique et programmation (INF111). Aucun framework, aucune étape de build :
HTML + CSS + JavaScript (modules ES). Fonctionne hors ligne ; Supabase est optionnel (classement partagé, suivi enseignant).

## Architecture

```
algoquest/
├── index.html            Coquille de la page
├── css/style.css         Styles
├── js/
│   ├── config.js         Réglages (Supabase, code enseignant)  ← seul fichier à éditer
│   ├── app.js            Point d'entrée : routeur + en-tête
│   ├── views.js          Pages (accueil, auth, parcours, exercice, classement…)
│   ├── core.js           Logique pure : correction, points, progression, pénalité, grades
│   ├── bank.js           Chargement de data/ et séquence ordonnée des exercices
│   ├── store.js          IndexedDB, session, journal du joueur
│   ├── runner.js         Client du worker Python
│   ├── worker.js         Pyodide (exécution Python dans le navigateur)
│   └── cloud.js          Adaptateur Supabase (REST)
├── data/
│   ├── courses.json      Index des modules ET contenu des cours (résumé, objectifs, sections, à retenir)
│   ├── exercises/        10 fichiers, un par module : chacun est un TABLEAU JSON d'exercices
│   └── challenges/       transversal_challenges.json : tableau de 30 défis
├── docs/                 Documents de référence (rapport de validation, lot 1 rédigé) — non lus par l'application
├── tools/check_bank.py   Contrôle facultatif de la banque (Python, développement uniquement)
└── supabase/schema.sql   Schéma de la base
```

Principe : `core.js` n'a aucune dépendance (testable seul) ; `views.js` ne parle qu'à `core`, `bank`, `store`, `cloud`, `runner`.

## Démarrage local

Aucune génération de données n'est nécessaire : `data/` est livré prêt à l'emploi.

1. Lancer un serveur statique (l'ouverture directe du fichier ne marche pas : modules ES + `fetch`) :
   ```bash
   python3 -m http.server 8080
   ```
   (Python ne sert ici qu'à servir des fichiers statiques ; tout autre serveur statique convient.)
2. Ouvrir http://localhost:8080

L'exécution des programmes Python des étudiants utilise Pyodide, chargé depuis un CDN : une connexion Internet est requise au premier usage.

## Contrôler la banque (facultatif)

```bash
python3 tools/check_bank.py
```
Vérifie les fichiers de `data/`, les corrigés et exécute les solutions Python contre leurs tests.

## Cours

La page **Cours** (`#/courses`) est publique. Chaque module a un cours défini dans `data/courses.json` :
`summary`, `objectives`, `sections[{title, body}]`, `key_points`, `pitfalls`. Le texte des sections accepte un markdown minimal :
paragraphes, listes `- `, tableaux `| a | b |`, blocs ```` ```python ````, `**gras**` et `` `code` ``. Pour ajouter ou corriger un cours, éditer ce fichier
(aucun code à toucher).

Déploiement : copier le dossier tel quel sur GitHub Pages, Netlify ou Vercel (site statique, HTTPS requis pour le hachage des mots de passe).

## Fonctionnement des exercices

- **Parcours linéaire** : 240 exercices dans l'ordre des modules, puis les défis. On ne choisit pas : « S'exercer » ouvre toujours l'exercice courant.
- **Tentatives** : 3 maximum par exercice. Réussite à la 1re = 100 % des points (10), 2e = 70 % (7), 3e = 40 % (4).
- **Validation** : l'écran de résultat affiche le corrigé puis « Exercice suivant ». Si l'étudiant s'arrête, il reprend au suivant à la prochaine visite.
- **Après 3 échecs** : 0 point, corrigé affiché, passage au suivant (sinon le parcours serait bloqué).
- **Exercices terminés** : consultables en lecture seule depuis « Parcours », impossible de les rejouer pour regagner des points.
- Inactivité : aucune pénalité jusqu'à 4 jours ; ensuite −2 % du solde par jour, plafonné à 20 %.

## Connexion à Supabase

### 1. Créer le projet
1. Compte sur https://supabase.com → **New project** (région proche, mot de passe base de données à noter).
2. Attendre la fin de l'initialisation.

### 2. Créer le backend
**SQL Editor → New query**, coller le contenu de `supabase/schema.sql`, **Run**.
Vérifier dans **Table Editor** : tables `profiles` et `attempts`.

### 3. Relier l'application
**Project Settings → API** : copier *Project URL* et la clé **anon public** dans `js/config.js` :
```js
SUPABASE_URL: "https://xxxx.supabase.co",
SUPABASE_ANON_KEY: "eyJ...",
TEACHER_CODE: "un-code-simple",   // optionnel
```
Ne jamais mettre la clé `service_role` dans ce fichier.

### 4. Tester
**a) Depuis un terminal** (remplacer URL et clé) :
```bash
URL=https://xxxx.supabase.co ; KEY=eyJ...
# lecture
curl "$URL/rest/v1/profiles?select=*" -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
# écriture
curl -X POST "$URL/rest/v1/profiles" -H "apikey: $KEY" -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" -d '{"matricule":"TEST1","pseudo":"test"}'
```
Attendu : `[]` puis une réponse vide (201). Supprimer ensuite la ligne dans Table Editor.

**b) Depuis l'application** : créer un compte → *Réglages* → **Tester la connexion** (« Connexion Supabase OK ») →
résoudre un exercice → **Synchroniser maintenant**. La ligne doit apparaître dans `profiles` et `attempts`,
et le classement/page Enseignant passent en mode « Données Supabase ».

**c) Erreurs fréquentes** : `HTTP 401` = mauvaise clé ; `HTTP 404` = schéma non exécuté ; `HTTP 42501` = politiques RLS manquantes ; CORS = URL mal copiée.

## Sécurité (à lire)

- Les exercices, tests cachés et le code de l'application sont dans le navigateur : un étudiant averti peut les lire. Acceptable pour de l'entraînement, **pas pour une évaluation notée**.
- Les mots de passe sont salés et hachés (SHA-256) en local seulement ; Supabase ne reçoit ni mot de passe ni e-mail.
- Les politiques du `schema.sql` autorisent l'écriture anonyme : n'importe qui connaissant la clé anon peut modifier des lignes. Convient à une classe de confiance. Pour durcir : activer **Supabase Auth**, lier `profiles.matricule` à `auth.uid()` et restreindre les politiques `insert/update` à `auth.uid() = id`.
- `TEACHER_CODE` est une barrière légère côté client, pas une vraie sécurité.

## Sauvegarde

*Réglages → Exporter* produit un JSON (compte + journal) importable sur un autre appareil. Sans Supabase, la progression vit uniquement dans le navigateur : vider ses données l'efface.
