/* Cles utilisees pour ranger les donnees dans le navigateur. */
var KEY_USERS = "recrutpro.users";
var KEY_JOBS = "recrutpro.jobs";
var KEY_APPLICATIONS = "recrutpro.applications";
var KEY_INTERVIEWS = "recrutpro.interviews";
var KEY_CVS = "recrutpro.cvs";
var KEY_SESSION = "recrutpro.session";
var KEY_SEEDED = "recrutpro.seeded";

/* Les deux types de comptes. */
var ROLE_CANDIDATE = "candidate";
var ROLE_COMPANY = "company";

/* Les statuts possibles. */
var APPLICATION_STATUS_LIST = [
  "pending",
  "reviewed",
  "interview",
  "accepted",
  "rejected",
];
var JOB_STATUS_LIST = ["open", "closed", "draft"];
var INTERVIEW_STATUS_LIST = ["scheduled", "done", "cancelled"];

/* Listes proposees dans les formulaires et les filtres. */
var CONTRACT_TYPES = ["Temps plein", "Temps partiel", "Freelance", "Stage"];
var WORK_MODES = ["Sur site", "Hybride", "Teletravail"];
var EXPERIENCE_LEVELS = ["Debutant", "Junior", "Confirme", "Senior"];
var CATEGORIES = [
  "Informatique",
  "Design",
  "Marketing",
  "Finance",
  "Ingenierie",
  "Ressources humaines",
  "Commerce",
  "Santé",
  "Hôtellerie-Restauration",
  "Transport",
  "Éducation",
  "Industrie",
  "Art et culture",
  "Mode",
  "Agroalimentaire",
];
var CITIES = [
  "Tunis",
  "Sousse",
  "Sfax",
  "Nabeul",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Bizerte",
  "Béja",
  "Jendouba",
  "Le Kef",
  "Siliana",
  "Zaghouan",
  "Monastir",
  "Mahdia",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gabès",
  "Médenine",
  "Tataouine",
  "Gafsa",
  "Tozeur",
  "Kébili",
];
var INTERVIEW_MODES = ["Sur site", "Visioconference", "Telephone"];

/* Texte affiche pour le statut d'une candidature. */
function applicationStatusLabel(status) {
  if (status === "pending") {
    return "En attente";
  }
  if (status === "reviewed") {
    return "Consultee";
  }
  if (status === "interview") {
    return "Entretien";
  }
  if (status === "accepted") {
    return "Acceptee";
  }
  if (status === "rejected") {
    return "Refusee";
  }
  return status;
}

/* Classe CSS qui donne la couleur de la puce. */
function applicationStatusClass(status) {
  if (status === "pending") {
    return "status-pending";
  }
  if (status === "reviewed") {
    return "status-reviewed";
  }
  if (status === "interview") {
    return "status-interview";
  }
  if (status === "accepted") {
    return "status-accepted";
  }
  if (status === "rejected") {
    return "status-rejected";
  }
  return "status-pending";
}

function jobStatusLabel(status) {
  if (status === "open") {
    return "Publiee";
  }
  if (status === "closed") {
    return "Fermee";
  }
  if (status === "draft") {
    return "Brouillon";
  }
  return status;
}

function jobStatusClass(status) {
  if (status === "open") {
    return "status-accepted";
  }
  if (status === "closed") {
    return "status-rejected";
  }
  return "status-pending";
}

function interviewStatusLabel(status) {
  if (status === "scheduled") {
    return "Planifie";
  }
  if (status === "done") {
    return "Termine";
  }
  if (status === "cancelled") {
    return "Annule";
  }
  return status;
}

function interviewStatusClass(status) {
  if (status === "scheduled") {
    return "status-interview";
  }
  if (status === "done") {
    return "status-accepted";
  }
  return "status-rejected";
}
