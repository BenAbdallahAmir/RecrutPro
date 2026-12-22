

/* Verifie si le stockage est disponible */
function storageAvailable() {
  try {
    localStorage.setItem("recrutpro.test", "1");
    localStorage.removeItem("recrutpro.test");
    return true;
  } catch (error) {
    return false;
  }
}

/* Lit une valeur. Renvoie fallback si la cle n'existe pas. */
function storageRead(key, fallback) {
  try {
    var text = localStorage.getItem(key);
    if (text === null) {
      return fallback;
    }
    return JSON.parse(text);
  } catch (error) {
    return fallback;
  }
}

/* Lit une liste. Renvoie toujours un tableau. */
function storageReadList(key) {
  var value = storageRead(key, []);
  if (Array.isArray(value)) {
    return value;
  }
  return [];
}

/* Ecrit une valeur. Renvoie true si ca a marche. */
function storageWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function storageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    return;
  }
}

/* Efface seulement les donnees de RecrutPro. */
function storageClearAll() {
  storageRemove(KEY_USERS);
  storageRemove(KEY_JOBS);
  storageRemove(KEY_APPLICATIONS);
  storageRemove(KEY_INTERVIEWS);
  storageRemove(KEY_CVS);
  storageRemove(KEY_SESSION);
  storageRemove(KEY_SEEDED);
}
