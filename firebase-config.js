/* Configuration Firebase (voir LISEZ-MOI-FIREBASE.md).
   Ces valeurs ne sont pas secrètes : la sécurité vient des règles Firestore (firestore.rules).
   Laissez projectId et apiKey vides pour utiliser l'application seule, sans partage en ligne. */
window.FIREBASE_CONFIG = {
  projectId: "online-tournament-manager",
  apiKey: "AIzaSyAHLofCrgqZpLJX0s_DOqJXSdEe9YqTLxM",
  editorEmail: "editeur@tournoi.local",   // compte « éditeur » (tout modifier)
  scorerEmail: "scores@tournoi.local"     // compte « scores » (saisir les scores seulement)
};
