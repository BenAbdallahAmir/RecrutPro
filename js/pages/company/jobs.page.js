/* jobs.page.js (entreprise) : les offres de l'entreprise, avec filtre par
   statut et boutons pour ouvrir ou fermer une offre. */

var currentUser = null;
var currentStatus = "";

function myJobs() {
  return getJobsByCompany(currentUser.id);
}

function renderJobFilters() {
  var jobs = myJobs();
  var html = jobFilterHtml("", "Toutes", jobs.length);

  for (var i = 0; i < JOB_STATUS_LIST.length; i = i + 1) {
    var status = JOB_STATUS_LIST[i];
    var count = 0;

    for (var j = 0; j < jobs.length; j = j + 1) {
      if (jobs[j].status === status) {
        count = count + 1;
      }
    }
    html = html + jobFilterHtml(status, jobStatusLabel(status), count);
  }

  document.querySelector("[data-job-filters]").innerHTML = html;
  bindJobFilters();
}

function jobFilterHtml(value, label, count) {
  var active = "";

  if (value === currentStatus) {
    active = " is-active";
  }

  return '<button type="button" class="status-filter' + active + '" ' +
    'data-status="' + value + '">' +
    escapeHtml(label) + '<span class="status-filter-count">' + count + "</span></button>";
}

function renderJobsList() {
  var container = document.querySelector("[data-jobs-list]");
  var counts = countApplicationsByJob(currentUser.id);
  var allJobs = myJobs();
  var jobs = [];

  for (var i = 0; i < allJobs.length; i = i + 1) {
    if (!currentStatus || allJobs[i].status === currentStatus) {
      jobs.push(allJobs[i]);
    }
  }

  if (jobs.length === 0) {
    if (currentStatus) {
      container.innerHTML = emptyStateHtml(
        "bi-briefcase",
        "Aucune offre dans ce statut",
        "Changez de filtre pour voir vos autres offres.",
        "",
        ""
      );
    } else {
      container.innerHTML = emptyStateHtml(
        "bi-briefcase",
        "Aucune offre",
        "Publiez votre premiere offre pour recevoir des candidatures.",
        "Publier une offre",
        "job-editor.html"
      );
    }
    return;
  }

  var html = '<div class="table-card"><table class="table">' +
    "<thead><tr>" +
      "<th>Offre</th>" +
      '<th class="d-none d-lg-table-cell">Publiee le</th>' +
      "<th>Candidatures</th>" +
      "<th>Statut</th>" +
      '<th class="text-end">Actions</th>' +
    "</tr></thead><tbody>";

  for (var j = 0; j < jobs.length; j = j + 1) {
    var job = jobs[j];
    var count = counts[job.id] || 0;

    var buttonLabel = "Ouvrir";
    if (job.status === "open") {
      buttonLabel = "Fermer";
    }

    html = html +
      "<tr>" +
        "<td>" +
          '<p class="table-main-text mb-0"><a href="' + pageUrl("jobDetails", "id", job.id) + '">' +
            escapeHtml(job.title) + "</a></p>" +
          '<p class="table-sub-text mb-0">' + escapeHtml(job.city) +
            '<span class="sep-dot mx-1"></span>' + escapeHtml(job.contractType) + "</p>" +
        "</td>" +
        '<td class="d-none d-lg-table-cell">' + escapeHtml(formatDateShort(job.createdAt)) + "</td>" +
        '<td><a href="' + pageUrl("companyApplications", "job", job.id) + '"><strong>' +
          count + "</strong></a></td>" +
        "<td>" + jobBadgeHtml(job.status) + "</td>" +
        '<td class="text-end"><div class="d-flex justify-content-end gap-2">' +
          '<a class="btn btn-outline-dark btn-sm" href="' +
            pageUrl("companyJobEditor", "id", job.id) + '">Modifier</a>' +
          '<button class="btn btn-outline-dark btn-sm" type="button" data-toggle-job="' +
            escapeHtml(job.id) + '">' + buttonLabel + "</button>" +
        "</div></td>" +
      "</tr>";
  }

  container.innerHTML = html + "</tbody></table></div>";
  bindToggleJobButtons();
}

/* Les boutons sont refabriques a chaque affichage : on leur reattache
   l'ecouteur apres chaque rendu. */
function bindJobFilters() {
  var buttons = document.querySelectorAll("[data-status]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onJobFilterClick);
  }
}

function onJobFilterClick() {
  currentStatus = this.getAttribute("data-status");
  renderJobFilters();
  renderJobsList();
}

function bindToggleJobButtons() {
  var buttons = document.querySelectorAll("[data-toggle-job]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onToggleJobClick);
  }
}

function onToggleJobClick() {
  var result = toggleJobStatus(this.getAttribute("data-toggle-job"));
  if (!result.success) {
    return;
  }

  if (result.job.status === "open") {
    toastSuccess("Offre remise en ligne.");
  } else {
    toastSuccess("Offre fermee.");
  }

  renderJobFilters();
  renderJobsList();
}

function startCompanyJobs() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  renderJobFilters();
  renderJobsList();
}

startCompanyJobs();
