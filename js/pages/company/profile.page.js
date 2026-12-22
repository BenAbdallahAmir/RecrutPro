/* profile.page.js (entreprise) : formulaire du profil de l'entreprise. */

var currentUser = null;
var companyForm = null;

function fillCompanySelects() {
  var sector = document.querySelector('[data-options="categories"]');
  if (sector) {
    sector.innerHTML = selectOptionsHtml(CATEGORIES, currentUser.sector, "Choisir un secteur");
  }
}

function fillCompanyForm() {
  companyForm.elements.companyName.value = currentUser.companyName || "";
  companyForm.elements.sector.value = currentUser.sector || "";
  companyForm.elements.size.value = currentUser.size || "";
  companyForm.elements.description.value = currentUser.description || "";
  companyForm.elements.email.value = currentUser.email || "";
  companyForm.elements.website.value = currentUser.website || "";
  companyForm.elements.address.value = currentUser.address || "";
}

function onCompanySubmit(event) {
  event.preventDefault();

  var emailField = companyForm.elements.email;
  var valid = true;

  if (!checkRequired(companyForm.elements.companyName, "Entrez le nom de l'entreprise.")) {
    valid = false;
  }
  if (!checkRequired(emailField, "Entrez votre adresse email.")) {
    valid = false;
  } else if (!checkEmail(emailField, "Entrez une adresse valide, comme nom@exemple.com.")) {
    valid = false;
  }
  if (!checkUrlIfFilled(companyForm.elements.website, "Entrez une adresse complete commencant par https://")) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(companyForm);
    return;
  }

  var email = emailField.value.trim().toLowerCase();
  var other = findUserByEmail(email);

  if (other && other.id !== currentUser.id) {
    showFieldError(emailField, "Cette adresse est deja utilisee par un autre compte.");
    return;
  }

  var newName = companyForm.elements.companyName.value.trim();

  var saved = updateUser(currentUser.id, {
    companyName: newName,
    sector: companyForm.elements.sector.value,
    size: companyForm.elements.size.value.trim(),
    description: companyForm.elements.description.value.trim(),
    email: email,
    website: companyForm.elements.website.value.trim(),
    address: companyForm.elements.address.value.trim()
  });

  if (!saved.success) {
    toastError(saved.message);
    return;
  }

  /* Le nom de l'entreprise est recopie dans chaque offre pour l'afficher
     sans relire le compte. S'il change, on met les offres a jour. */
  if (newName !== currentUser.companyName) {
    var jobs = getJobsByCompany(currentUser.id);
    for (var i = 0; i < jobs.length; i = i + 1) {
      updateJob(jobs[i].id, { companyName: newName });
    }
  }

  currentUser = saved.user;
  toastSuccess("Profil enregistre.");
  renderTopbarUser();
}

function onCompanyReset(event) {
  event.preventDefault();
  fillCompanyForm();
  toastInfo("Modifications annulees.");
}

function startCompanyProfile() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  companyForm = document.querySelector("[data-company-form]");
  if (!companyForm) {
    return;
  }

  fillCompanySelects();
  fillCompanyForm();
  clearErrorsWhileTyping(companyForm);

  companyForm.addEventListener("submit", onCompanySubmit);
  companyForm.addEventListener("reset", onCompanyReset);
}

startCompanyProfile();
