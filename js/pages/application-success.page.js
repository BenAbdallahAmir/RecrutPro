function showApplicationSuccess() {
  var leadBox = document.querySelector("[data-success-lead]");
  var applicationId = urlParam("id");
  var application = null;

  if (applicationId) {
    application = findApplicationById(applicationId);
  }

  if (!application) {
    if (leadBox) {
      leadBox.textContent =
        "Retrouvez le suivi de vos candidatures dans votre espace candidat.";
    }
    return;
  }

  var job = findJobById(application.jobId);
  if (!job) {
    return;
  }

  if (leadBox) {
    leadBox.innerHTML =
      "Merci pour votre candidature au poste de <strong>" +
      escapeHtml(job.title) +
      "</strong> chez <strong>" +
      escapeHtml(job.companyName) +
      "</strong>. Une copie vous a ete envoyee par email.";
  }

  var step = document.querySelector("[data-step-company]");
  if (step) {
    step.textContent = job.companyName + " examine votre dossier";
  }
}

showApplicationSuccess();
