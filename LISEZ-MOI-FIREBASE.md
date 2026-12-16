# Tournois scolaires — mise en ligne (GitHub Pages + Firebase)

Tout le monde ouvre le lien et **consulte** l'horaire, les scores et les classements.
Pour **modifier**, il faut un mot de passe. Il y en a deux :

| Mot de passe | Compte Firebase | Ce qu'il permet |
|---|---|---|
| Éditeur | `editeur@tournoi.local` | tout : créer/modifier/supprimer les tournois, groupes, plan, PDF |
| Scores | `scores@tournoi.local` | saisir les scores seulement (idéal pour les arbitres) |

Personne ne tape l'adresse e-mail : seul le mot de passe est demandé.

## 1. Créer le projet Firebase (gratuit, offre Spark, ~5 min)
1. https://console.firebase.google.com → **Ajouter un projet** (Google Analytics : inutile).
2. **Build → Firestore Database → Créer une base de données** (mode production, région `eur3` ou `europe-west6`).
3. **Build → Authentication → Commencer → E-mail/Mot de passe → Activer** (laissez « Lien par e-mail » désactivé).
4. Onglet **Utilisateurs → Ajouter un utilisateur** deux fois :
   - `editeur@tournoi.local` + votre mot de passe éditeur
   - `scores@tournoi.local` + le mot de passe pour les arbitres
5. **Firestore → Règles** : collez le contenu de `firestore.rules` → **Publier**.
   (Sans ces règles, la base n'est pas protégée : c'est l'étape qui sécurise les mots de passe.)
6. **⚙ Paramètres du projet → Général → Vos applications → </> Web** : enregistrez une appli,
   notez `projectId` et `apiKey`.

## 2. Renseigner `firebase-config.js`
Remplissez `projectId` et `apiKey` (ces deux valeurs sont publiques par conception).
Laissez les deux adresses e-mail telles quelles, ou changez-les ici **et** dans `firestore.rules`.

## 3. Publier sur GitHub Pages
Dépôt → **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
L'adresse sera `https://<compte>.github.io/<dépôt>/`. Sur téléphone : « Ajouter à l'écran d'accueil ».

## Bon à savoir
- Sans configuration (`projectId` vide), l'application fonctionne seule, données sur l'appareil.
- La page se met à jour toutes les 6 secondes chez les spectateurs.
- Pour changer un mot de passe : Firebase → Authentication → utilisateur → ⋮ → Réinitialiser le mot de passe / ou supprimer et recréer.
- Pour ouvrir à plus de personnes avec leurs propres comptes, il suffit d'ajouter leurs e-mails dans `firestore.rules`.
