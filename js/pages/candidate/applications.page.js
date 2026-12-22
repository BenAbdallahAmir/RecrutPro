

var currentUser = null;
var currentStatus = "";

function myApplications() {
  return getApplicationsByCandidate(currentUser.id);
}

function renderStatusFilters() {
  var counts = countApplicationsByStatus(myApplications());
  var html = statusFilterHtml("", "Toutes", counts.total);

  for (var i = 0; i < APPLICATION_STATUS_LIST.length; i = i + 1) {
    var status = APPLICATION_STATUS_LIST[i];
    html = html + statusFilterHtml(status, applicationStatusLabel(status), counts[status]);
  }

  document.querySelector("[data-status-filters]").innerHTML = html;
  bindStatusFilters();
}

function statusFilterHtml(value, label, count) {
  var active = "";

  if (value === currentStatus) {
    active = " is-active";
  }

  return '<button type="button" class="status-filter' + active + '" ' +
    'data-status="' + value + '">' +
    escapeHtml(label) + '<span class="status-filter-count">' + count + "</span></button>";
}

function historyHtml(application) {
  var html = '<ol class="app-history">';

  for (var i = 0; i < application.history.length; i = i + 1) {
    var step = application.history[i];
    var stepClass = " is-done";

    if (i === application.history.length - 1) {
      stepClass = " is-current";
    }

    html = html +
      '<li class="app-history-step' + stepClass + '">' +
        '<span class="app-history-dot"></span>' +
        '<span class="app-history-label">' + escapeHtml(applicationStatusLabel(step.status)) + "</span>" +
        '<span class="app-history-date">' + escapeHtml(formatDateShort(step.date)) + "</span>" +
      "</li>";
  }
  return html + "</ol>";
}

function renderApplicationsList() {
  var container = document.querySelector("[data-applications-list]");
  var applications = filterApplicationsByStatus(myApplications(), currentStatus);

  if (applications.length === 0) {
    if (currentStatus) {
      container.innerHTML = emptyStateHtml(
        "bi-send",
        "Aucune candidature dans ce statut",
        "Changez de filtre pour voir les autres candidatures.",
        "",
        ""
      );
    } else {
      container.innerHTML = emptyStateHtml(
        "bi-send",
        "Aucune candidature",
        "Parcourez les offres et postulez pour suivre vos dossiers ici.",
        "Voir les offres",
        "../jobs/jobs.html"
      );
    }
    return;
  }

  var html = "";

  for (var i = 0; i < applications.length; i = i + 1) {
    var application = applications[i];
    var job = findJobById(application.jobId);

    var title = escapeHtml("Offre supprimee");
    var company = "";
    var city = "";

    if (job) {
      title = '<a href="' + pageUrl("jobDetails", "id", job.id) + '">' + escapeHtml(job.title) + "</a>";
      company = job.companyName;
      city = '<span class="sep-dot"></span>' + escapeHtml(job.city);
    }

    html = html +
      '<article class="app-card">' +
        '<div class="app-card-main">' +
          companyLogoHtml(company) +
          "<div>" +
            '<h3 class="app-card-title">' + title + "</h3>" +
            '<p class="app-card-meta">' + escapeHtml(company) + city + "</p>" +
          "</div>" +
          applicationBadgeHtml(application.status) +
        "</div>" +
        '<div class="app-card-side">' +
          '<p class="app-card-date">Envoyee le ' + escapeHtml(formatDateShort(application.createdAt)) + "</p>" +
        "</div>" +
      "</article>";
  }

  container.innerHTML = html;
}

function bindStatusFilters() {
  var buttons = document.querySelectorAll("[data-status]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onStatusFilterClick);
  }
}

function onStatusFilterClick() {
  currentStatus = this.getAttribute("data-status");
  renderStatusFilters();
  renderApplicationsList();
}

function startCandidateApplications() {
  if (!guardRequire(ROLE_CANDIDATE)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  renderStatusFilters();
  renderApplicationsList();
}

startCandidateApplications();
