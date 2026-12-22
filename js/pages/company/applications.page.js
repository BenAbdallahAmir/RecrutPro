/* applications.page.js (entreprise) : les candidatures recues, filtrables
   par statut et par offre. */

var currentUser = null;
var currentStatus = "";
var currentJobId = "";

function companyApplications() {
  return getApplicationsByCompany(currentUser.id);
}

function renderStatusFilters() {
  var counts = countApplicationsByStatus(companyApplications());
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

/* Liste deroulante des offres de l'entreprise. */
function renderJobFilter() {
  var select = document.querySelector("[data-job-filter]");
  var jobs = getJobsByCompany(currentUser.id);
  var html = '<option value="">Toutes les offres</option>';

  for (var i = 0; i < jobs.length; i = i + 1) {
    var selected = "";
    if (jobs[i].id === currentJobId) {
      selected = " selected";
    }

    html = html + '<option value="' + escapeHtml(jobs[i].id) + '"' + selected + ">" +
      escapeHtml(truncateText(jobs[i].title, 40)) + "</option>";
  }

  select.innerHTML = html;
}

function renderApplicationsList() {
  var container = document.querySelector("[data-applications-list]");
  var all = companyApplications();
  var applications = [];

  for (var i = 0; i < all.length; i = i + 1) {
    if (currentStatus && all[i].status !== currentStatus) {
      continue;
    }
    if (currentJobId && all[i].jobId !== currentJobId) {
      continue;
    }
    applications.push(all[i]);
  }

  if (applications.length === 0) {
    var text = "Les candidatures a vos offres apparaitront ici.";
    if (currentStatus || currentJobId) {
      text = "Aucune candidature ne correspond a ces filtres.";
    }
    container.innerHTML = emptyStateHtml("bi-inbox", "Aucune candidature", text, "", "");
    return;
  }

  var html = '<div class="table-card"><table class="table">' +
    "<thead><tr>" +
      "<th>Candidat</th>" +
      '<th class="d-none d-md-table-cell">Ville</th>' +
      '<th class="d-none d-lg-table-cell">Recue le</th>' +
      "<th>Statut</th>" +
      '<th class="text-end">Action</th>' +
    "</tr></thead><tbody>";

  for (var j = 0; j < applications.length; j = j + 1) {
    html = html + applicantRowHtml(applications[j]);
  }

  container.innerHTML = html + "</tbody></table></div>";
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

function onJobFilterChange() {
  currentJobId = this.value;
  renderStatusFilters();
  renderApplicationsList();
}

function startCompanyApplications() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  /* On peut arriver depuis la liste des offres avec ?job=... */
  currentJobId = urlParam("job") || "";

  renderJobFilter();
  renderStatusFilters();
  renderApplicationsList();

  var select = document.querySelector("[data-job-filter]");
  if (select) {
    select.addEventListener("change", onJobFilterChange);
  }
}

startCompanyApplications();
