/* job-editor.page.js : creation et modification d'une offre.

   La meme page sert aux deux cas : si l'adresse contient ?id=, on charge
   l'offre et on passe en mode modification ; sinon on cree. */

var currentUser = null;
var jobForm = null;
var editedJob = null;

function fillJobEditorSelects() {
  fillOneSelect("categories", CATEGORIES);
  fillOneSelect("cities", CITIES);
  fillOneSelect("contracts", CONTRACT_TYPES);
  fillOneSelect("modes", WORK_MODES);
  fillOneSelect("levels", EXPERIENCE_LEVELS);
}

function fillOneSelect(name, values) {
  var element = document.querySelector('[data-options="' + name + '"]');
  if (element) {
    element.innerHTML = selectOptionsHtml(values, "", "Choisir");
  }
}

function fillJobForm(job) {
  jobForm.elements.title.value = job.title;
  jobForm.elements.category.value = job.category;
  jobForm.elements.city.value = job.city;
  jobForm.elements.contractType.value = job.contractType;
  jobForm.elements.workMode.value = job.workMode;
  jobForm.elements.experienceLevel.value = job.experienceLevel;
  jobForm.elements.salaryMin.value = job.salaryMin || "";
  jobForm.elements.salaryMax.value = job.salaryMax || "";
  jobForm.elements.deadline.value = job.deadline || "";
  jobForm.elements.description.value = job.description;
  /* Les listes sont saisies une ligne par element. */
  jobForm.elements.missions.value = job.missions.join("\n");
  jobForm.elements.requirements.value = job.requirements.join("\n");
  jobForm.elements.benefits.value = job.benefits.join("\n");
  jobForm.elements.skills.value = job.skills.join(", ");
  jobForm.elements.status.value = job.status;
}

function collectJobForm() {
  return {
    companyId: currentUser.id,
    companyName: userDisplayName(currentUser),
    title: jobForm.elements.title.value.trim(),
    category: jobForm.elements.category.value,
    city: jobForm.elements.city.value,
    contractType: jobForm.elements.contractType.value,
    workMode: jobForm.elements.workMode.value,
    experienceLevel: jobForm.elements.experienceLevel.value,
    salaryMin: Number(jobForm.elements.salaryMin.value) || 0,
    salaryMax: Number(jobForm.elements.salaryMax.value) || 0,
    deadline: jobForm.elements.deadline.value,
    description: jobForm.elements.description.value.trim(),
    missions: textToList(jobForm.elements.missions.value, "\n"),
    requirements: textToList(jobForm.elements.requirements.value, "\n"),
    benefits: textToList(jobForm.elements.benefits.value, "\n"),
    skills: textToList(jobForm.elements.skills.value, ","),
    status: jobForm.elements.status.value
  };
}

/* Passe la page en mode modification. */
function switchToEditMode(job) {
  editedJob = job;
  fillJobForm(job);

  var submitLabel = document.querySelector("[data-submit-label]");
  if (submitLabel) {
    submitLabel.textContent = "Enregistrer les modifications";
  }

  var deleteButton = document.querySelector("[data-delete-job]");
  if (deleteButton) {
    deleteButton.hidden = false;
  }

  var heading = document.querySelector(".dash-topbar-title");
  if (heading) {
    heading.textContent = "Modifier l'offre";
  }
  document.title = "Modifier l'offre - RecrutPro";
}

function onJobFormSubmit(event) {
  event.preventDefault();

  var valid = true;

  if (!checkRequired(jobForm.elements.title, "Entrez l'intitule du poste.")) {
    valid = false;
  }
  if (!checkRequired(jobForm.elements.category, "Choisissez un secteur.")) {
    valid = false;
  }
  if (!checkRequired(jobForm.elements.city, "Choisissez une ville.")) {
    valid = false;
  }
  if (!checkRequired(jobForm.elements.contractType, "Choisissez un type de contrat.")) {
    valid = false;
  }
  if (!checkMinLength(jobForm.elements.description, 30, "Decrivez le poste en au moins 30 caracteres.")) {
    valid = false;
  }
  if (!checkPositiveIfFilled(jobForm.elements.salaryMin, "Entrez un salaire valide.")) {
    valid = false;
  }
  if (!checkPositiveIfFilled(jobForm.elements.salaryMax, "Entrez un salaire valide.")) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(jobForm);
    return;
  }

  var data = collectJobForm();

  /* Verification qui porte sur deux champs a la fois. */
  if (data.salaryMin && data.salaryMax && data.salaryMin > data.salaryMax) {
    showFieldError(jobForm.elements.salaryMax, "Le salaire maximum doit etre superieur au minimum.");
    return;
  }

  var result;
  if (editedJob) {
    result = updateJob(editedJob.id, data);
  } else {
    result = addJob(data);
  }

  if (!result.success) {
    toastError(result.message);
    return;
  }

  if (editedJob) {
    toastSuccess("Offre mise a jour.");
  } else {
    toastSuccess("Offre publiee.");
  }

  /* Petite pause pour laisser le temps de lire le message. */
  window.setTimeout(goToCompanyJobs, 700);
}

function goToCompanyJobs() {
  goToPage("companyJobs");
}

function onDeleteJobClick() {
  if (!editedJob) {
    return;
  }

  /* Une action irreversible demande une confirmation. */
  var sure = window.confirm(
    "Supprimer cette offre ? Les candidatures associees seront egalement supprimees."
  );
  if (!sure) {
    return;
  }

  deleteJob(editedJob.id);
  toastSuccess("Offre supprimee.");
  window.setTimeout(goToCompanyJobs, 700);
}

function startJobEditor() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  jobForm = document.querySelector("[data-job-form]");
  if (!jobForm) {
    return;
  }

  fillJobEditorSelects();
  clearErrorsWhileTyping(jobForm);

  var jobId = urlParam("id");
  if (jobId) {
    var job = findJobById(jobId);
    /* On verifie que l'offre appartient bien a l'entreprise connectee :
       sinon, changer l'adresse suffirait a modifier l'offre d'un autre. */
    if (job && job.companyId === currentUser.id) {
      switchToEditMode(job);
    } else {
      toastError("Offre introuvable.");
    }
  }

  jobForm.addEventListener("submit", onJobFormSubmit);

  var deleteButton = document.querySelector("[data-delete-job]");
  if (deleteButton) {
    deleteButton.addEventListener("click", onDeleteJobClick);
  }
}

startJobEditor();
