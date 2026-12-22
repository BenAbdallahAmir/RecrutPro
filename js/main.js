/* main.js : code commun, charge par toutes les pages juste avant le
   script de la page.

   Il fait trois choses :
   1. prevenir si le stockage du navigateur est indisponible,
   2. inserer les donnees de demonstration au premier lancement,
   3. activer la barre de navigation. */

function startApp() {
  if (!storageAvailable()) {
    toastError("Le stockage local est desactive dans ce navigateur. Les donnees ne seront pas conservees.");
  }

  seedRun();

  navbarInit();
}

/* Les scripts sont charges avec defer : la page est deja construite
   quand cette ligne s'execute. */
startApp();
