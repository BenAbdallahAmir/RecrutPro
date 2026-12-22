var currentJob = null;
var currentUser = null;
var applyForm = null;

function listBlockHtml(title, items) {
  if (!items || items.length === 0) {
    return "";
  }

  var html =
    '<section class="jobd-block"><h2>' +
    escapeHtml(title) +
    '</h2><ul class="jobd-list">';
  for (var i = 0; i < items.length; i = i + 1) {
    html = html + "<li>" + escapeHtml(items[i]) + "</li>";
  }
  return html + "</ul></section>";
}

function overviewRowHtml(label, value) {
  return (
    "<div><dt>" +
    escapeHtml(label) +
    "</dt><dd>" +
    escapeHtml(value || "-") +
    "</dd></div>"
  );
}

function renderJobNotFound() {
  document.querySelector("[data-job-detail]").innerHTML =
    '<section class="jobd-hero"><div class="container">' +
    emptyStateHtml(
      "bi-exclamation-circle",
      "Offre introuvable",
      "Cette offre n'existe plus ou le lien est incorrect.",
      "Voir toutes les offres",
      "jobs.html",
    ) +
    "</div></section>";
}

function renderJobDetail() {
  var job = currentJob;

  var deadline = "";
  if (job.deadline) {
    deadline =
      '<p class="jobd-deadline">Candidatures jusqu\'au ' +
      escapeHtml(formatDateShort(job.deadline)) +
      "</p>";
  }

  document.querySelector("[data-job-detail]").innerHTML =
    '<section class="jobd-hero"><div class="container">' +
    '<a class="jobd-back" href="jobs.html">' +
    '<i class="bi bi-chevron-left"></i>Retour aux offres</a>' +
    '<div class="jobd-head">' +
    companyLogoHtml(job.companyName, "lg") +
    '<div class="jobd-headings">' +
    '<h1 class="jobd-title">' +
    escapeHtml(job.title) +
    "</h1>" +
    '<p class="jobd-company">' +
    escapeHtml(job.companyName) +
    '<span class="sep-dot"></span>' +
    escapeHtml(job.category) +
    "</p>" +
    jobMetaHtml(job) +
    "</div>" +
    '<div class="jobd-actions">' +
    '<p class="jobd-salary">' +
    salaryHtml(job, "par mois") +
    "</p>" +
    '<a class="btn btn-primary btn-lg w-100" href="#postuler">Postuler</a>' +
    deadline +
    "</div>" +
    "</div>" +
    "</div></section>" +
    '<section class="jobd-body"><div class="container"><div class="row g-5">' +
    '<div class="col-lg-8">' +
    '<section class="jobd-block"><h2>Description du poste</h2><p>' +
    escapeHtml(job.description) +
    "</p></section>" +
    listBlockHtml("Missions", job.missions) +
    listBlockHtml("Profil recherche", job.requirements) +
    listBlockHtml("Ce que nous offrons", job.benefits) +
    "</div>" +
    '<div class="col-lg-4"><aside class="jobd-sidebar">' +
    '<div class="card-soft card-soft-pad">' +
    '<h2 class="h6">Resume de l\'offre</h2>' +
    '<dl class="jobd-overview">' +
    overviewRowHtml("Contrat", job.contractType) +
    overviewRowHtml("Mode", job.workMode) +
    overviewRowHtml("Experience", job.experienceLevel) +
    overviewRowHtml("Ville", job.city) +
    overviewRowHtml("Secteur", job.category) +
    overviewRowHtml("Publiee", formatDateShort(job.createdAt)) +
    "</dl>" +
    "</div>" +
    '<div class="card-soft card-soft-pad">' +
    '<h2 class="h6">Competences attendues</h2>' +
    tagListHtml(job.skills, 10) +
    "</div>" +
    '<div class="card-soft card-soft-pad">' +
    '<h2 class="h6">L\'entreprise</h2>' +
    '<div class="d-flex align-items-center gap-3 mt-3">' +
    companyLogoHtml(job.companyName) +
    '<div><p class="fw-bold mb-0">' +
    escapeHtml(job.companyName) +
    "</p>" +
    '<p class="text-muted-warm small mb-0">' +
    escapeHtml(job.city) +
    "</p></div>" +
    "</div>" +
    "</div>" +
    "</aside></div>" +
    "</div></div></section>";
}

function showApplyGate(message, actionLabel, actionUrl) {
  var gate = document.querySelector("[data-apply-gate]");
  var action = "";

  if (actionLabel) {
    action =
      '<a class="btn btn-primary" href="' +
      actionUrl +
      '">' +
      escapeHtml(actionLabel) +
      "</a>";
  }

  gate.hidden = false;
  applyForm.hidden = true;
  gate.innerHTML = "<p>" + escapeHtml(message) + "</p>" + action;
}

function setupApplySection() {
  document.querySelector("[data-apply-section]").hidden = false;
  currentUser = sessionUser();

  if (!currentUser) {
    showApplyGate(
      "Connectez-vous avec un compte candidat pour postuler a cette offre.",
      "Se connecter",
      pageUrl(
        "login",
        "redirect",
        window.location.pathname + window.location.search,
      ),
    );
    return;
  }

  if (currentUser.role === ROLE_COMPANY) {
    showApplyGate(
      "Vous etes connecte avec un compte entreprise. Seuls les candidats peuvent postuler.",
      "",
      "",
    );
    return;
  }

  if (hasApplied(currentUser.id, currentJob.id)) {
    showApplyGate(
      "Vous avez deja postule a cette offre.",
      "Suivre mes candidatures",
      pageUrl("candidateApplications"),
    );
    return;
  }

  document.querySelector("[data-apply-gate]").hidden = true;
  applyForm.hidden = false;
  prefillApplyForm();

  applyForm.elements.cv.addEventListener("change", onCvFileChange);
  clearErrorsWhileTyping(applyForm);
  applyForm.addEventListener("submit", onApplySubmit);
}

/* Le candidat n'a pas a ressaisir ce qui est deja dans son profil. */
function prefillApplyForm() {
  applyForm.elements.firstName.value = currentUser.firstName || "";
  applyForm.elements.lastName.value = currentUser.lastName || "";
  applyForm.elements.email.value = currentUser.email || "";
  applyForm.elements.phone.value = currentUser.phone || "";
  applyForm.elements.city.value = currentUser.city || "";
  applyForm.elements.portfolio.value = currentUser.portfolio || "";
}

function onCvFileChange() {
  var label = applyForm.querySelector("[data-file-name]");

  if (this.files.length > 0) {
    label.innerHTML = "<strong>" + escapeHtml(this.files[0].name) + "</strong>";
  } else {
    label.innerHTML = "<strong>Choisir un fichier</strong>";
  }
  clearFieldError(this);
}

function onApplySubmit(event) {
  event.preventDefault();

  var fileField = applyForm.elements.cv;
  var valid = true;

  if (!checkRequired(applyForm.elements.firstName, "Entrez votre prenom.")) {
    valid = false;
  }
  if (!checkRequired(applyForm.elements.lastName, "Entrez votre nom.")) {
    valid = false;
  }
  if (!checkRequired(applyForm.elements.email, "Entrez votre adresse email.")) {
    valid = false;
  } else if (
    !checkEmail(
      applyForm.elements.email,
      "Entrez une adresse valide, comme nom@exemple.com.",
    )
  ) {
    valid = false;
  }
  if (
    !checkRequired(applyForm.elements.phone, "Entrez un numero de telephone.")
  ) {
    valid = false;
  } else if (
    !checkPhone(
      applyForm.elements.phone,
      "Entrez un numero de telephone valide.",
    )
  ) {
    valid = false;
  }
  if (
    !checkUrlIfFilled(
      applyForm.elements.portfolio,
      "Entrez une adresse complete commencant par https://",
    )
  ) {
    valid = false;
  }
  if (fileField.files.length === 0) {
    showFieldError(fileField, "Joignez votre CV au format PDF, DOC ou DOCX.");
    valid = false;
  }

  if (!valid) {
    focusFirstError(applyForm);
    return;
  }

  var saved = addApplication({
    jobId: currentJob.id,
    candidateId: currentUser.id,
    firstName: applyForm.elements.firstName.value.trim(),
    lastName: applyForm.elements.lastName.value.trim(),
    email: applyForm.elements.email.value.trim(),
    phone: applyForm.elements.phone.value.trim(),
    city: applyForm.elements.city.value.trim(),
    portfolio: applyForm.elements.portfolio.value.trim(),
    coverLetter: applyForm.elements.coverLetter.value.trim(),
    cvFileName: fileField.files[0].name,
  });

  if (!saved.success) {
    toastError(saved.message);
    return;
  }

  goToPage("applicationSuccess", "id", saved.application.id);
}

function startJobDetailsPage() {
  applyForm = document.querySelector("[data-apply-form]");

  var jobId = urlParam("id");
  if (jobId) {
    currentJob = findJobById(jobId);
  }

  if (!currentJob) {
    renderJobNotFound();
    return;
  }

  document.title =
    currentJob.title + " - " + currentJob.companyName + " | RecrutPro";

  var lead = document.querySelector("[data-apply-lead]");
  if (lead) {
    lead.innerHTML =
      "Envoyez votre candidature a <strong>" +
      escapeHtml(currentJob.companyName) +
      "</strong>. Les champs marques d'une etoile sont obligatoires.";
  }

  var cover = document.querySelector("[data-cover-placeholder]");
  if (cover) {
    cover.setAttribute(
      "placeholder",
      "Expliquez a " +
        currentJob.companyName +
        " pourquoi ce poste vous interesse.",
    );
  }

  renderJobDetail();
  setupApplySection();
}

startJobDetailsPage();
