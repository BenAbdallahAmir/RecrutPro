/* application-detail.page.js : le dossier d'une candidature, la decision
   et la planification d'un entretien. */

var currentUser = null;
var currentApplication = null;
var currentJob = null;

function renderApplicationNotFound() {
  document.querySelector("[data-application-detail]").innerHTML = emptyStateHtml(
    "bi-exclamation-circle",
    "Candidature introuvable",
    "Cette candidature n'existe plus ou ne concerne pas votre entreprise.",
    "Retour aux candidatures",
    "applications.html"
  );
}

/* --- Boutons de decision -------------------------------------------------
   Le statut actuel est desactive : on ne propose pas une action sans
   effet. */

function statusButtonsHtml() {
  return oneStatusButtonHtml("reviewed", "Marquer comme consultee", "bi-eye") +
    oneStatusButtonHtml("accepted", "Accepter", "bi-check-circle") +
    oneStatusButtonHtml("rejected", "Refuser", "bi-x-circle");
}

function oneStatusButtonHtml(status, label, icon) {
  var disabled = "";
  if (currentApplication.status === status) {
    disabled = " disabled";
  }

  return '<button class="btn btn-outline-dark" type="button" data-set-status="' + status + '"' +
    disabled + '><i class="bi ' + icon + '"></i>' + escapeHtml(label) + "</button>";
}

/* --- Entretien ------------------------------------------------------------ */

function interviewBlockHtml() {
  var interviews = getInterviewsByApplication(currentApplication.id);

  if (interviews.length > 0) {
    return scheduledInterviewsHtml(interviews);
  }
  return interviewFormHtml();
}

function scheduledInterviewsHtml(interviews) {
  var html = '<ul class="mini-list">';

  for (var i = 0; i < interviews.length; i = i + 1) {
    var interview = interviews[i];
    var place = "";

    if (interview.location) {
      place = '<span class="sep-dot mx-1"></span>' + escapeHtml(interview.location);
    }

    html = html +
      "<li>" +
        '<span class="stat-icon mb-0"><i class="bi bi-calendar-event"></i></span>' +
        '<div class="mini-list-body">' +
          '<p class="table-main-text mb-0">' + escapeHtml(formatDateShort(interview.date)) +
            " a " + escapeHtml(interview.time) + "</p>" +
          '<p class="table-sub-text mb-0">' + escapeHtml(interview.mode) + place + "</p>" +
        "</div>" +
        interviewBadgeHtml(interview.status) +
      "</li>";
  }

  return html + "</ul>" +
    '<a class="btn btn-outline-dark btn-sm mt-3" href="interviews.html">Gerer les entretiens</a>';
}

function interviewFormHtml() {
  var today = new Date().toISOString().substring(0, 10);

  return '<form class="row g-3" data-interview-form novalidate>' +
      '<div class="col-sm-6 form-group">' +
        '<label class="form-label" for="iv-date">Date *</label>' +
        '<input class="form-control" type="date" id="iv-date" name="date" min="' + today + '">' +
        '<p class="field-error"></p>' +
      "</div>" +
      '<div class="col-sm-6 form-group">' +
        '<label class="form-label" for="iv-time">Heure *</label>' +
        '<input class="form-control" type="time" id="iv-time" name="time">' +
        '<p class="field-error"></p>' +
      "</div>" +
      '<div class="col-sm-6 form-group">' +
        '<label class="form-label" for="iv-mode">Mode</label>' +
        '<select class="form-select" id="iv-mode" name="mode">' +
          selectOptionsHtml(INTERVIEW_MODES, "Sur site", "") +
        "</select>" +
      "</div>" +
      '<div class="col-sm-6 form-group">' +
        '<label class="form-label" for="iv-location">Lieu ou lien</label>' +
        '<input class="form-control" type="text" id="iv-location" name="location" ' +
          'placeholder="Bureau de Tunis, ou lien visio">' +
      "</div>" +
      '<div class="col-12 form-group">' +
        '<label class="form-label" for="iv-notes">Note interne</label>' +
        '<textarea class="form-control" id="iv-notes" name="notes" rows="2"></textarea>' +
      "</div>" +
      '<div class="col-12">' +
        '<button class="btn btn-primary" type="submit">Planifier l\'entretien</button>' +
      "</div>" +
    "</form>";
}

/* --- Affichage complet ---------------------------------------------------- */

function renderApplicationDetail() {
  var fullName = currentApplication.firstName + " " + currentApplication.lastName;
  var candidate = findCandidateById(currentApplication.candidateId);

  var role = "Candidat";
  if (candidate && candidate.title) {
    role = candidate.title;
  }

  var portfolio = "";
  if (currentApplication.portfolio) {
    portfolio = '<p class="mt-3 mb-0"><a class="btn-link-accent" href="' +
      escapeHtml(currentApplication.portfolio) + '" target="_blank" rel="noopener">' +
      '<i class="bi bi-link-45deg"></i>Portfolio</a></p>';
  }

  var skills = "";
  if (candidate) {
    skills = tagListHtml(candidate.skills, 10);
  }

  var letter = '<p class="text-muted-warm mb-0">Aucune lettre jointe.</p>';
  if (currentApplication.coverLetter) {
    letter = '<p class="appd-letter">' + escapeHtml(currentApplication.coverLetter) + "</p>";
  }

  var jobBlock = '<p class="text-muted-warm mb-0">Offre supprimee.</p>';
  if (currentJob) {
    jobBlock = '<p class="table-main-text mb-1"><a href="' +
        pageUrl("jobDetails", "id", currentJob.id) + '">' + escapeHtml(currentJob.title) + "</a></p>" +
      '<p class="table-sub-text mb-0">' + escapeHtml(currentJob.city) +
        '<span class="sep-dot mx-1"></span>' + escapeHtml(currentJob.contractType) + "</p>";
  }

  document.querySelector("[data-application-detail]").innerHTML =
    '<nav><ol class="breadcrumb mb-4">' +
      '<li class="breadcrumb-item"><a href="applications.html">Candidatures</a></li>' +
      '<li class="breadcrumb-item active">' + escapeHtml(fullName) + "</li>" +
    "</ol></nav>" +

    '<div class="row g-4"><div class="col-lg-8">' +

      '<section class="panel">' +
        '<div class="appd-head">' +
          avatarHtml(fullName, "", "lg") +
          "<div>" +
            '<h2 class="appd-name" id="cand-title">' + escapeHtml(fullName) + "</h2>" +
            '<p class="appd-role">' + escapeHtml(role) + "</p>" +
          "</div>" +
          applicationBadgeHtml(currentApplication.status) +
        "</div>" +
        '<ul class="meta-list mt-4">' +
          '<li><i class="bi bi-envelope"></i>' +
            escapeHtml(currentApplication.email) + "</li>" +
          '<li><i class="bi bi-telephone"></i>' +
            escapeHtml(currentApplication.phone || "-") + "</li>" +
          '<li><i class="bi bi-geo-alt"></i>' +
            escapeHtml(currentApplication.city || "-") + "</li>" +
        "</ul>" +
        portfolio +
        skills +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title" id="letter-title">Lettre de motivation</h2>' +
        letter +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title" id="cv-title">CV</h2>' +
        '<div class="appd-file">' +
          '<span class="appd-file-icon"><i class="bi bi-file-earmark-text"></i></span>' +
          "<div>" +
            '<p class="table-main-text mb-0">' +
              escapeHtml(currentApplication.cvFileName || "Aucun fichier") + "</p>" +
            '<p class="table-sub-text mb-0">Transmis le ' +
              escapeHtml(formatDateShort(currentApplication.createdAt)) + "</p>" +
          "</div>" +
        "</div>" +
        '<p class="demo-note mt-3"><i class="bi bi-info-circle"></i>' +
          "Projet sans serveur : seul le nom du fichier est conserve.</p>" +
      "</section>" +

    "</div>" + '<div class="col-lg-4">' +

      '<section class="panel">' +
        '<h2 class="panel-title" id="decision-title">Decision</h2>' +
        '<div class="d-grid gap-2">' + statusButtonsHtml() + "</div>" +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title" id="interview-title">Entretien</h2>' +
        "<div>" + interviewBlockHtml() + "</div>" +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title" id="job-title">Offre concernee</h2>' +
        jobBlock +
      "</section>" +

    "</div></div>";

  bindStatusButtons();
  bindInterviewForm();
}

/* --- Actions --------------------------------------------------------------
   Tout est refabrique a chaque affichage : on reattache les ecouteurs
   apres chaque rendu. */

function bindStatusButtons() {
  var buttons = document.querySelectorAll("[data-set-status]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onStatusButtonClick);
  }
}

function onStatusButtonClick() {
  var result = updateApplicationStatus(
    currentApplication.id,
    this.getAttribute("data-set-status")
  );

  if (!result.success) {
    toastError(result.message);
    return;
  }

  currentApplication = result.application;
  toastSuccess("Statut mis a jour.");
  renderApplicationDetail();
}

function bindInterviewForm() {
  var form = document.querySelector("[data-interview-form]");
  if (!form) {
    return;
  }

  clearErrorsWhileTyping(form);
  form.addEventListener("submit", onInterviewSubmit);
}

function onInterviewSubmit(event) {
  event.preventDefault();

  var form = event.target;
  var valid = true;

  if (!checkRequired(form.elements.date, "Choisissez une date.")) {
    valid = false;
  }
  if (!checkRequired(form.elements.time, "Choisissez une heure.")) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(form);
    return;
  }

  var saved = addInterview({
    applicationId: currentApplication.id,
    jobId: currentApplication.jobId,
    candidateId: currentApplication.candidateId,
    companyId: currentUser.id,
    date: form.elements.date.value,
    time: form.elements.time.value,
    mode: form.elements.mode.value,
    location: form.elements.location.value.trim(),
    notes: form.elements.notes.value.trim()
  });

  if (!saved.success) {
    toastError(saved.message);
    return;
  }

  /* Planifier un entretien change aussi le statut de la candidature :
     on relit donc la version a jour. */
  currentApplication = findApplicationById(currentApplication.id);
  toastSuccess("Entretien planifie.");
  renderApplicationDetail();
}

function startApplicationDetail() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  var id = urlParam("id");
  if (id) {
    currentApplication = findApplicationById(id);
  }

  /* Une candidature adressee a une autre entreprise ne doit pas etre
     lisible en changeant l'identifiant dans l'adresse. */
  if (!currentApplication || currentApplication.companyId !== currentUser.id) {
    renderApplicationNotFound();
    return;
  }

  currentJob = findJobById(currentApplication.jobId);
  renderApplicationDetail();
}

startApplicationDetail();
