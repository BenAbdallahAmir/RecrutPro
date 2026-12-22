

/* Logo d'entreprise fabrique avec les initiales du nom. */
function companyLogoHtml(companyName, size) {
  var sizeClass = "";
  if (size === "lg") {
    sizeClass = " co-logo-lg";
  }

  return '<span class="co-logo ' + logoTone(companyName) + sizeClass + '">' +
    escapeHtml(getInitials(companyName)) +
    "</span>";
}

function avatarHtml(name, variant, size) {
  var classes = "avatar";
  if (size) {
    classes = classes + " avatar-" + size;
  }
  if (variant) {
    classes = classes + " avatar-" + variant;
  }

  return '<span class="' + classes + '">' +
    escapeHtml(getInitials(name)) +
    "</span>";
}

/* Les trois puces de statut. */
function applicationBadgeHtml(status) {
  return '<span class="status ' + applicationStatusClass(status) + '">' +
    escapeHtml(applicationStatusLabel(status)) + "</span>";
}

function jobBadgeHtml(status) {
  return '<span class="status ' + jobStatusClass(status) + '">' +
    escapeHtml(jobStatusLabel(status)) + "</span>";
}

function interviewBadgeHtml(status) {
  return '<span class="status ' + interviewStatusClass(status) + '">' +
    escapeHtml(interviewStatusLabel(status)) + "</span>";
}

/* Liste d'etiquettes (competences, langues...). */
function tagListHtml(items, limit) {
  if (!items || items.length === 0) {
    return "";
  }

  var html = '<ul class="tag-list mt-3">';
  for (var i = 0; i < items.length && i < limit; i = i + 1) {
    html = html + "<li>" + escapeHtml(items[i]) + "</li>";
  }
  return html + "</ul>";
}

/* Ville, contrat et niveau, avec les icones Bootstrap. */
function jobMetaHtml(job) {
  return '<ul class="meta-list mt-3">' +
    '<li><i class="bi bi-geo-alt"></i>' + escapeHtml(job.city) + "</li>" +
    '<li><i class="bi bi-briefcase"></i>' + escapeHtml(job.contractType) + "</li>" +
    '<li><i class="bi bi-bar-chart"></i>' + escapeHtml(job.experienceLevel) + "</li>" +
    "</ul>";
}

/* Texte du salaire, suivi de "/ mois" quand un montant existe. */
function salaryHtml(job, suffix) {
  var html = escapeHtml(formatSalary(job.salaryMin, job.salaryMax));
  if (job.salaryMin || job.salaryMax) {
    html = html + "<span>" + suffix + "</span>";
  }
  return html;
}

/* --- Carte d'offre ------------------------------------------------------- */

function jobCardHtml(job) {
  var url = pageUrl("jobDetails", "id", job.id);

  var featuredClass = "";
  var chip = '<span class="chip chip-outline">' + escapeHtml(job.contractType) + "</span>";

  return (
    '<article class="job-card job-card-featured' +
    featuredClass +
    '">' +
    '<div class="job-card-top">' +
    companyLogoHtml(job.companyName) +
    '<span class="job-card-company">' +
    escapeHtml(job.companyName) +
    "</span>" +
    chip +
    "</div>" +
    '<h3 class="job-card-title"><a href="' +
    url +
    '">' +
    escapeHtml(job.title) +
    "</a></h3>" +
    jobMetaHtml(job) +
    tagListHtml(job.skills, 3) +
    '<div class="job-card-foot">' +
    '<p class="job-card-salary">' +
    salaryHtml(job, " / mois") +
    "</p>" +
    '<a class="btn btn-outline-dark btn-sm" href="' +
    url +
    "\">Voir l'offre</a>" +
    "</div>" +
    "</article>"
  );
}

/* --- Ligne d'offre, format horizontal de la page Offres ------------------ */

function jobRowHtml(job) {
  var url = pageUrl("jobDetails", "id", job.id);

  return '<article class="job-row">' +
      '<div class="job-row-body">' +
        companyLogoHtml(job.companyName) +
        '<div class="job-row-main">' +
          '<h3 class="job-row-title"><a href="' + url + '">' + escapeHtml(job.title) + "</a></h3>" +
          '<p class="job-row-company">' + escapeHtml(job.companyName) + "</p>" +
          jobMetaHtml(job) +
          tagListHtml(job.skills, 3) +
        "</div>" +
      "</div>" +
      '<div class="job-row-side">' +
        '<p class="job-row-salary">' + salaryHtml(job, "par mois") + "</p>" +
        '<a class="btn btn-outline-dark btn-sm" href="' + url + '">Voir le detail</a>' +
      "</div>" +
    "</article>";
}

/* --- Pagination ----------------------------------------------------------
   Affiche au plus trois numeros autour de la page courante. */

function paginationHtml(current, total) {
  if (total <= 1) {
    return "";
  }

  var start = Math.max(1, Math.min(current - 1, total - 2));
  var end = Math.min(total, start + 2);
  var numbers = "";

  if (start > 1) {
    numbers = numbers + pageItemHtml(1, current);
    if (start > 2) {
      numbers = numbers + '<li class="page-item disabled"><span class="page-link">&hellip;</span></li>';
    }
  }
  for (var i = start; i <= end; i = i + 1) {
    numbers = numbers + pageItemHtml(i, current);
  }
  if (end < total) {
    if (end < total - 1) {
      numbers = numbers + '<li class="page-item disabled"><span class="page-link">&hellip;</span></li>';
    }
    numbers = numbers + pageItemHtml(total, current);
  }

  var firstDisabled = "";
  if (current === 1) {
    firstDisabled = " disabled";
  }
  var lastDisabled = "";
  if (current === total) {
    lastDisabled = " disabled";
  }

  return '<nav><ul class="pagination justify-content-center">' +
      '<li class="page-item' + firstDisabled + '">' +
        '<button class="page-link" type="button" data-page="' + (current - 1) + '"' +
          firstDisabled + ">Precedent</button></li>" +
      numbers +
      '<li class="page-item' + lastDisabled + '">' +
        '<button class="page-link" type="button" data-page="' + (current + 1) + '"' +
          lastDisabled + ">Suivant</button></li>" +
    "</ul></nav>";
}

function pageItemHtml(number, current) {
  var active = "";
  if (number === current) {
    active = " active";
  }

  return '<li class="page-item' + active + '">' +
    '<button class="page-link" type="button" data-page="' + number + '">' +
    number + "</button></li>";
}

/* --- Ligne de candidat, espace entreprise -------------------------------- */

function applicantRowHtml(application) {
  var fullName = application.firstName + " " + application.lastName;
  var url = pageUrl("companyApplicationDetail", "id", application.id);

  return "<tr>" +
      "<td>" +
        '<div class="d-flex align-items-center gap-3">' +
          avatarHtml(fullName, "", "sm") +
          "<div>" +
            '<p class="table-main-text mb-0"><a href="' + url + '">' + escapeHtml(fullName) + "</a></p>" +
            '<p class="table-sub-text mb-0">' + escapeHtml(application.email) + "</p>" +
          "</div>" +
        "</div>" +
      "</td>" +
      '<td class="d-none d-md-table-cell">' + escapeHtml(application.city || "-") + "</td>" +
      '<td class="d-none d-lg-table-cell">' + escapeHtml(formatDateShort(application.createdAt)) + "</td>" +
      "<td>" + applicationBadgeHtml(application.status) + "</td>" +
      '<td class="text-end"><a class="btn btn-outline-dark btn-sm" href="' + url + '">Examiner</a></td>' +
    "</tr>";
}

/* --- Carte de candidat, recherche de profils ----------------------------- */

function candidateCardHtml(candidate) {
  var fullName = candidate.firstName + " " + candidate.lastName;

  return '<article class="card-soft card-soft-pad h-100 d-flex flex-column">' +
      '<div class="d-flex align-items-center gap-3">' +
        avatarHtml(fullName, "sand", "lg") +
        "<div>" +
          '<h3 class="h6 mb-0">' + escapeHtml(fullName) + "</h3>" +
          '<p class="text-muted-warm small mb-0">' + escapeHtml(candidate.title || "Profil") + "</p>" +
        "</div>" +
      "</div>" +
      '<ul class="meta-list mt-4">' +
        '<li><i class="bi bi-geo-alt"></i>' + escapeHtml(candidate.city || "-") + "</li>" +
        '<li><i class="bi bi-clock"></i>' +
          escapeHtml(pluralize(candidate.experienceYears || 0, "an", "ans")) + "</li>" +
      "</ul>" +
      tagListHtml(candidate.skills, 4) +
      '<p class="text-muted-warm small mt-3 mb-4">' + escapeHtml(truncateText(candidate.bio, 110)) + "</p>" +
      '<div class="mt-auto">' +
        '<span class="chip chip-neutral">' + escapeHtml(candidate.availability || "Non precise") + "</span>" +
      "</div>" +
    "</article>";
}

/* --- Ligne d'entretien ---------------------------------------------------- */

function interviewRowHtml(interview, candidateName, jobTitle) {
  return "<tr>" +
      "<td>" +
        '<div class="d-flex align-items-center gap-3">' +
          avatarHtml(candidateName, "dark", "sm") +
          "<div>" +
            '<p class="table-main-text mb-0">' + escapeHtml(candidateName) + "</p>" +
            '<p class="table-sub-text mb-0">' + escapeHtml(jobTitle) + "</p>" +
          "</div>" +
        "</div>" +
      "</td>" +
      "<td>" +
        '<p class="table-main-text mb-0">' + escapeHtml(formatDateShort(interview.date)) + "</p>" +
        '<p class="table-sub-text mb-0">' + escapeHtml(interview.time) + "</p>" +
      "</td>" +
      '<td class="d-none d-md-table-cell">' + escapeHtml(interview.mode) + "</td>" +
      "<td>" + interviewBadgeHtml(interview.status) + "</td>" +
      '<td class="text-end">' +
        '<div class="btn-group btn-group-sm">' +
          '<button class="btn btn-outline-dark btn-sm" type="button" data-action="done" data-id="' +
            escapeHtml(interview.id) + '">Termine</button>' +
          '<button class="btn btn-outline-dark btn-sm" type="button" data-action="cancel" data-id="' +
            escapeHtml(interview.id) + '">Annuler</button>' +
        "</div>" +
      "</td>" +
    "</tr>";
}

/* --- Carte de chiffre ----------------------------------------------------- */

function statCardHtml(value, label, icon) {
  return '<article class="stat-card">' +
      '<span class="stat-icon"><i class="bi ' + icon + '"></i></span>' +
      '<p class="stat-value">' + escapeHtml(String(value)) + "</p>" +
      '<p class="stat-label">' + escapeHtml(label) + "</p>" +
    "</article>";
}

/* --- Message quand il n'y a rien a afficher -------------------------------- */

function emptyStateHtml(icon, title, text, actionLabel, actionUrl) {
  var action = "";
  if (actionLabel && actionUrl) {
    action = '<a class="btn btn-primary" href="' + actionUrl + '">' + escapeHtml(actionLabel) + "</a>";
  }

  return '<div class="empty-state">' +
      '<span class="empty-state-icon"><i class="bi ' + icon + '"></i></span>' +
      "<h3>" + escapeHtml(title) + "</h3>" +
      "<p>" + escapeHtml(text) + "</p>" +
      action +
    "</div>";
}

/* --- Options d'une liste deroulante ---------------------------------------- */

function selectOptionsHtml(values, selected, placeholder) {
  var html = "";
  if (placeholder) {
    html = '<option value="">' + escapeHtml(placeholder) + "</option>";
  }

  for (var i = 0; i < values.length; i = i + 1) {
    var isSelected = "";
    if (values[i] === selected) {
      isSelected = " selected";
    }
    html = html + '<option value="' + escapeHtml(values[i]) + '"' + isSelected + ">" +
      escapeHtml(values[i]) + "</option>";
  }
  return html;
}
