function renderHomeStats() {
  showStat("jobs", getOpenJobs().length);
  showStat("companies", getAllCompanies().length);
  showStat("candidates", getAllCandidates().length);
  showStat("applications", getAllApplications().length);
}

function showStat(name, value) {
  var element = document.querySelector('[data-stat="' + name + '"]');
  if (element) {
    element.textContent = formatNumber(value);
  }
}

function renderFeaturedJobs() {
  var container = document.querySelector("[data-featured-jobs]");
  if (!container) {
    return;
  }

  var jobs = getFeaturedJobs(4);

  if (jobs.length === 0) {
    container.innerHTML =
      '<div class="col-12">' +
      emptyStateHtml(
        "bi-briefcase",
        "Aucune offre pour le moment",
        "Les offres publiees par les entreprises apparaitront ici.",
        "",
        "",
      ) +
      "</div>";
    return;
  }

  var html = "";
  for (var i = 0; i < jobs.length; i = i + 1) {
    html = html + '<div class="col-md-6">' + jobCardHtml(jobs[i]) + "</div>";
  }
  container.innerHTML = html;
}

renderHomeStats();
renderFeaturedJobs();
