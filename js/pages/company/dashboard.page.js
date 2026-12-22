/* dashboard.page.js (entreprise) : chiffres, dernieres candidatures,
   entretiens a venir et offres en ligne. */

var currentUser = null;

function renderCompanyStats() {
  var stats = getCompanyStats(currentUser.id);

  document.querySelector("[data-stats]").innerHTML =
    statCardHtml(stats.openJobs, "Offres en ligne", "bi-briefcase") +
    statCardHtml(stats.applications, "Candidatures recues", "bi-inbox") +
    statCardHtml(stats.pending, "A examiner", "bi-hourglass-split") +
    statCardHtml(stats.interviews, "Entretiens prevus", "bi-calendar-check");
}

function renderRecentApplications() {
  var container = document.querySelector("[data-recent-applications]");
  var applications = getApplicationsByCompany(currentUser.id);

  if (applications.length === 0) {
    container.innerHTML = emptyStateHtml(
      "bi-inbox",
      "Aucune candidature",
      "Les candidatures a vos offres apparaitront ici.",
      "Publier une offre",
      "job-editor.html"
    );
    return;
  }

  var html = '<ul class="mini-list">';

  for (var i = 0; i < applications.length && i < 5; i = i + 1) {
    var application = applications[i];
    var job = findJobById(application.jobId);
    var fullName = application.firstName + " " + application.lastName;
    var url = pageUrl("companyApplicationDetail", "id", application.id);

    var jobTitle = "Offre supprimee";
    if (job) {
      jobTitle = job.title;
    }

    html = html +
      "<li>" +
        avatarHtml(fullName, "", "sm") +
        '<div class="mini-list-body">' +
          '<p class="table-main-text mb-0"><a href="' + url + '">' + escapeHtml(fullName) + "</a></p>" +
          '<p class="table-sub-text mb-0">' + escapeHtml(jobTitle) + "</p>" +
        "</div>" +
        applicationBadgeHtml(application.status) +
      "</li>";
  }

  container.innerHTML = html + "</ul>";
}

function renderCompanyInterviews() {
  var container = document.querySelector("[data-upcoming-interviews]");
  var interviews = getUpcomingInterviews(currentUser.id, 4);

  if (interviews.length === 0) {
    container.innerHTML = '<p class="text-muted-warm small mb-0">Aucun entretien prevu pour le moment.</p>';
    return;
  }

  var html = '<ul class="mini-list">';

  for (var i = 0; i < interviews.length; i = i + 1) {
    var interview = interviews[i];
    var application = findApplicationById(interview.applicationId);
    var fullName = "Candidat";

    if (application) {
      fullName = application.firstName + " " + application.lastName;
    }

    html = html +
      "<li>" +
        avatarHtml(fullName, "dark", "sm") +
        '<div class="mini-list-body">' +
          '<p class="table-main-text mb-0">' + escapeHtml(fullName) + "</p>" +
          '<p class="table-sub-text mb-0">' +
            escapeHtml(formatDateShort(interview.date)) + " a " + escapeHtml(interview.time) +
            '<span class="sep-dot mx-1"></span>' + escapeHtml(interview.mode) +
          "</p>" +
        "</div>" +
      "</li>";
  }

  container.innerHTML = html + "</ul>";
}

function renderActiveJobs() {
  var container = document.querySelector("[data-active-jobs]");
  var counts = countApplicationsByJob(currentUser.id);
  var allJobs = getJobsByCompany(currentUser.id);
  var openJobs = [];

  for (var i = 0; i < allJobs.length; i = i + 1) {
    if (allJobs[i].status === "open") {
      openJobs.push(allJobs[i]);
    }
  }

  if (openJobs.length === 0) {
    container.innerHTML = emptyStateHtml(
      "bi-briefcase",
      "Aucune offre en ligne",
      "Publiez votre premiere offre pour commencer a recevoir des candidatures.",
      "Publier une offre",
      "job-editor.html"
    );
    return;
  }

  var html = '<div class="table-card"><table class="table">' +
    "<thead><tr>" +
      "<th>Offre</th>" +
      '<th class="d-none d-md-table-cell">Ville</th>' +
      "<th>Candidatures</th>" +
      '<th class="text-end">Action</th>' +
    "</tr></thead><tbody>";

  for (var j = 0; j < openJobs.length && j < 5; j = j + 1) {
    var job = openJobs[j];
    var count = counts[job.id] || 0;

    html = html +
      "<tr>" +
        '<td><p class="table-main-text mb-0">' + escapeHtml(job.title) + "</p>" +
          '<p class="table-sub-text mb-0">' + escapeHtml(job.contractType) + "</p></td>" +
        '<td class="d-none d-md-table-cell">' + escapeHtml(job.city) + "</td>" +
        "<td><strong>" + count + "</strong></td>" +
        '<td class="text-end"><a class="btn btn-outline-dark btn-sm" href="' +
          pageUrl("companyJobEditor", "id", job.id) + '">Modifier</a></td>' +
      "</tr>";
  }

  container.innerHTML = html + "</tbody></table></div>";
}

function startCompanyDashboard() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  renderCompanyStats();
  renderRecentApplications();
  renderCompanyInterviews();
  renderActiveJobs();
}

startCompanyDashboard();
