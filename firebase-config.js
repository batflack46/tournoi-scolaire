/* Configuration Firebase (voir LISEZ-MOI-FIREBASE.md).
   Ces valeurs ne sont pas secrètes : la sécurité vient des règles Firestore (firestore.rules).
   Laissez projectId et apiKey vides pour utiliser l'application seule, sans partage en ligne. */
window.FIREBASE_CONFIG = {
  projectId: "",          // ex. "tournoi-ecole-123"
  apiKey: "",             // « Clé API Web » du projet, commence par AIza…
  editorEmail: "editeur@tournoi.local",   // compte « éditeur » (tout modifier)
  scorerEmail: "scores@tournoi.local"     // compte « scores » (saisir les scores seulement)
};
