

var currentUser = null;

function renderCandidateStats() {
  var stats = getCandidateStats(currentUser.id);

  document.querySelector("[data-stats]").innerHTML =
    statCardHtml(stats.applications, "Candidatures envoyees", "bi-send") +
    statCardHtml(stats.pending, "En attente de reponse", "bi-hourglass-split") +
    statCardHtml(stats.interviews, "Entretiens prevus", "bi-calendar-check") +
    statCardHtml(stats.accepted, "Reponses positives", "bi-check-circle");
}

function renderRecentApplications() {
  var container = document.querySelector("[data-recent-applications]");
  var applications = getApplicationsByCandidate(currentUser.id);

  if (applications.length === 0) {
    container.innerHTML = emptyStateHtml(
      "bi-send",
      "Aucune candidature",
      "Vos candidatures apparaitront ici des que vous aurez postule.",
      "Voir les offres",
      "../jobs/jobs.html"
    );
    return;
  }

  var html = '<ul class="mini-list">';

  for (var i = 0; i < applications.length && i < 5; i = i + 1) {
    var application = applications[i];
    var job = findJobById(application.jobId);
    var title = "Offre supprimee";
    var company = "";

    if (job) {
      title = job.title;
      company = job.companyName;
    }

    html = html +
      "<li>" +
        companyLogoHtml(company) +
        '<div class="mini-list-body">' +
          '<p class="table-main-text mb-0">' + escapeHtml(title) + "</p>" +
          '<p class="table-sub-text mb-0">' + escapeHtml(company) +
            '<span class="sep-dot mx-1"></span>' +
            escapeHtml(formatDateShort(application.createdAt)) +
          "</p>" +
        "</div>" +
        applicationBadgeHtml(application.status) +
      "</li>";
  }

  container.innerHTML = html + "</ul>";
}

function renderCvProgress() {
  var cv = findCvByCandidate(currentUser.id);
  var percent = cvCompletion(cv);

  var label = document.querySelector("[data-cv-percent]");
  if (label) {
    label.textContent = percent + "%";
  }

  var bar = document.querySelector("[data-cv-bar]");
  if (bar) {
    bar.querySelector("span").style.width = percent + "%";
  }
}

function renderCandidateInterviews() {
  var container = document.querySelector("[data-upcoming-interviews]");
  var interviews = getInterviewsByCandidate(currentUser.id);
  var html = "";
  var found = 0;

  for (var i = 0; i < interviews.length; i = i + 1) {
    var interview = interviews[i];
    if (!isUpcomingInterview(interview)) {
      continue;
    }

    found = found + 1;
    var job = findJobById(interview.jobId);
    var title = "Entretien";
    if (job) {
      title = job.title;
    }

    html = html +
      "<li>" +
        '<span class="stat-icon mb-0"><i class="bi bi-calendar-event"></i></span>' +
        '<div class="mini-list-body">' +
          '<p class="table-main-text mb-0">' + escapeHtml(title) + "</p>" +
          '<p class="table-sub-text mb-0">' +
            escapeHtml(formatDateShort(interview.date)) + " a " + escapeHtml(interview.time) +
            '<span class="sep-dot mx-1"></span>' + escapeHtml(interview.mode) +
          "</p>" +
        "</div>" +
      "</li>";
  }

  if (found === 0) {
    container.innerHTML = '<p class="text-muted-warm small mb-0">Aucun entretien prevu pour le moment.</p>';
    return;
  }
  container.innerHTML = '<ul class="mini-list">' + html + "</ul>";
}

function startCandidateDashboard() {

  if (!guardRequire(ROLE_CANDIDATE)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  renderCandidateStats();
  renderRecentApplications();
  renderCvProgress();
  renderCandidateInterviews();
}

startCandidateDashboard();
