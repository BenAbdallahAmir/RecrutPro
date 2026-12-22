/* interviews.page.js : les entretiens planifies, avec changement de
   statut. */

var currentUser = null;
var currentStatus = "";

function companyInterviews() {
  return getInterviewsByCompany(currentUser.id);
}

function renderInterviewFilters() {
  var interviews = companyInterviews();
  var html = interviewFilterHtml("", "Tous", interviews.length);

  for (var i = 0; i < INTERVIEW_STATUS_LIST.length; i = i + 1) {
    var status = INTERVIEW_STATUS_LIST[i];
    var count = 0;

    for (var j = 0; j < interviews.length; j = j + 1) {
      if (interviews[j].status === status) {
        count = count + 1;
      }
    }
    html = html + interviewFilterHtml(status, interviewStatusLabel(status), count);
  }

  document.querySelector("[data-interview-filters]").innerHTML = html;
  bindInterviewFilters();
}

function interviewFilterHtml(value, label, count) {
  var active = "";

  if (value === currentStatus) {
    active = " is-active";
  }

  return '<button type="button" class="status-filter' + active + '" ' +
    'data-status="' + value + '">' +
    escapeHtml(label) + '<span class="status-filter-count">' + count + "</span></button>";
}

function renderInterviewsList() {
  var container = document.querySelector("[data-interviews-list]");
  var all = companyInterviews();
  var interviews = [];

  for (var i = 0; i < all.length; i = i + 1) {
    if (!currentStatus || all[i].status === currentStatus) {
      interviews.push(all[i]);
    }
  }

  if (interviews.length === 0) {
    if (currentStatus) {
      container.innerHTML = emptyStateHtml(
        "bi-calendar-check",
        "Aucun entretien dans ce statut",
        "Changez de filtre pour voir les autres entretiens.",
        "",
        ""
      );
    } else {
      container.innerHTML = emptyStateHtml(
        "bi-calendar-check",
        "Aucun entretien planifie",
        "Planifiez un entretien depuis le detail d'une candidature.",
        "Voir les candidatures",
        "applications.html"
      );
    }
    return;
  }

  var html = '<div class="table-card"><table class="table">' +
    "<thead><tr>" +
      "<th>Candidat</th>" +
      "<th>Date</th>" +
      '<th class="d-none d-md-table-cell">Mode</th>' +
      "<th>Statut</th>" +
      '<th class="text-end">Actions</th>' +
    "</tr></thead><tbody>";

  for (var j = 0; j < interviews.length; j = j + 1) {
    var interview = interviews[j];
    var application = findApplicationById(interview.applicationId);
    var job = findJobById(interview.jobId);

    var fullName = "Candidat";
    if (application) {
      fullName = application.firstName + " " + application.lastName;
    }

    var jobTitle = "Offre supprimee";
    if (job) {
      jobTitle = job.title;
    }

    html = html + interviewRowHtml(interview, fullName, jobTitle);
  }

  container.innerHTML = html + "</tbody></table></div>";
  bindInterviewActions();
}

/* Les boutons sont refabriques a chaque affichage : on leur reattache
   l'ecouteur apres chaque rendu. */
function bindInterviewFilters() {
  var buttons = document.querySelectorAll("[data-status]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onInterviewFilterClick);
  }
}

function onInterviewFilterClick() {
  currentStatus = this.getAttribute("data-status");
  renderInterviewFilters();
  renderInterviewsList();
}

function bindInterviewActions() {
  /* On cherche seulement dans le tableau : le bouton de deconnexion de la
     barre du haut porte lui aussi un attribut data-action. */
  var list = document.querySelector("[data-interviews-list]");
  var buttons = list.querySelectorAll("[data-action]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onInterviewActionClick);
  }
}

function onInterviewActionClick() {
  var id = this.getAttribute("data-id");
  var action = this.getAttribute("data-action");

  if (action === "done") {
    markInterviewDone(id);
    toastSuccess("Entretien marque comme termine.");
  } else if (action === "cancel") {
    cancelInterview(id);
    toastInfo("Entretien annule.");
  } else {
    return;
  }

  renderInterviewFilters();
  renderInterviewsList();
}

function startCompanyInterviews() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  renderInterviewFilters();
  renderInterviewsList();
}

startCompanyInterviews();
