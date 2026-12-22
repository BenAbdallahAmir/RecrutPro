

var MONTHS = [
  "janvier", "fevrier", "mars", "avril", "mai", "juin",
  "juillet", "aout", "septembre", "octobre", "novembre", "decembre"
];

/* "2026-01-15" devient "15 janvier 2026". */
function formatDate(value) {
  if (!value) {
    return "";
  }
  var date = new Date(value);
  if (isNaN(date.getTime())) {
    return "";
  }
  return date.getDate() + " " + MONTHS[date.getMonth()] + " " + date.getFullYear();
}

/* "2026-01-15" devient "15/01/2026". */
function formatDateShort(value) {
  if (!value) {
    return "";
  }
  var date = new Date(value);
  if (isNaN(date.getTime())) {
    return "";
  }
  return padNumber(date.getDate()) + "/" + padNumber(date.getMonth() + 1) + "/" + date.getFullYear();
}

/* Ajoute un zero devant les nombres a un chiffre : 5 devient "05". */
function padNumber(value) {
  if (value < 10) {
    return "0" + value;
  }
  return String(value);
}

/* 4000 devient "4 000". On ajoute un espace tous les trois chiffres,
   en partant de la droite. */
function formatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  var text = String(value);
  var result = "";
  var count = 0;

  for (var i = text.length - 1; i >= 0; i = i - 1) {
    result = text.charAt(i) + result;
    count = count + 1;
    if (count % 3 === 0 && i > 0) {
      result = "\u202F" + result;
    }
  }
  return result;
}

/* Fourchette de salaire. */
function formatSalary(min, max) {
  if (!min && !max) {
    return "Salaire non precise";
  }
  if (min && max) {
    return formatNumber(min) + " - " + formatNumber(max) + " TND";
  }
  if (min) {
    return "A partir de " + formatNumber(min) + " TND";
  }
  return "A partir de " + formatNumber(max) + " TND";
}

/* Initiales affichees dans les avatars : "Yasmine Trabelsi" donne "YT". */
function getInitials(name) {
  if (!name) {
    return "?";
  }

  var words = String(name).trim().split(" ");
  var first = words[0];
  var last = words[words.length - 1];

  if (words.length === 1) {
    return first.substring(0, 2).toUpperCase();
  }
  return (first.charAt(0) + last.charAt(0)).toUpperCase();
}

/* Choisit une couleur de logo a partir du nom, pour qu'une entreprise
   garde toujours la meme. */
function logoTone(name) {
  var tones = ["co-logo-a", "co-logo-b", "co-logo-c", "co-logo-d"];
  var text = String(name || "");
  var sum = 0;

  for (var i = 0; i < text.length; i = i + 1) {
    sum = sum + text.charCodeAt(i);
  }
  return tones[sum % tones.length];
}

/* Coupe un texte trop long, sans couper un mot en deux. */
function truncateText(text, maxLength) {
  var value = String(text || "");
  if (value.length <= maxLength) {
    return value;
  }

  var cut = value.substring(0, maxLength);
  var lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 0) {
    cut = cut.substring(0, lastSpace);
  }
  return cut + "...";
}

/* Protection contre l'injection de HTML : tout texte ecrit par un
   utilisateur passe par ici avant d'etre place dans la page. */
function escapeHtml(text) {
  if (text === null || text === undefined) {
    return "";
  }
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* 1 an / 3 ans */
function pluralize(count, singular, plural) {
  if (count > 1) {
    return count + " " + plural;
  }
  return count + " " + singular;
}

/* Recopie un objet en remplacant certains champs.
   Sert a modifier un enregistrement sans toucher l'original. */
function copyWithChanges(original, changes) {
  var result = {};
  var key;

  for (key in original) {
    result[key] = original[key];
  }
  for (key in changes) {
    result[key] = changes[key];
  }
  return result;
}

/* "React, CSS , Git" devient ["React", "CSS", "Git"]. */
function textToList(value, separator) {
  var pieces = String(value || "").split(separator);
  var list = [];

  for (var i = 0; i < pieces.length; i = i + 1) {
    var item = pieces[i].trim();
    if (item !== "") {
      list.push(item);
    }
  }
  return list;
}
