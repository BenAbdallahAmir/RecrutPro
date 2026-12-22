var currentUser = null;
var profileForm = null;

function fillProfileSelects() {
  var cities = document.querySelector('[data-options="cities"]');
  if (cities) {
    cities.innerHTML = selectOptionsHtml(
      CITIES,
      currentUser.city,
      "Choisir une ville",
    );
  }
}

function fillProfileForm() {
  profileForm.elements.firstName.value = currentUser.firstName || "";
  profileForm.elements.lastName.value = currentUser.lastName || "";
  profileForm.elements.email.value = currentUser.email || "";
  profileForm.elements.phone.value = currentUser.phone || "";
  profileForm.elements.title.value = currentUser.title || "";
  profileForm.elements.city.value = currentUser.city || "";
  profileForm.elements.experienceYears.value =
    currentUser.experienceYears || "";
  profileForm.elements.availability.value = currentUser.availability || "";
  profileForm.elements.portfolio.value = currentUser.portfolio || "";
  profileForm.elements.bio.value = currentUser.bio || "";

  profileForm.elements.skills.value = currentUser.skills.join(", ");
}

function onProfileSubmit(event) {
  event.preventDefault();

  var emailField = profileForm.elements.email;
  var valid = true;

  if (!checkRequired(profileForm.elements.firstName, "Entrez votre prenom.")) {
    valid = false;
  }
  if (!checkRequired(profileForm.elements.lastName, "Entrez votre nom.")) {
    valid = false;
  }
  if (!checkRequired(emailField, "Entrez votre adresse email.")) {
    valid = false;
  } else if (
    !checkEmail(emailField, "Entrez une adresse valide, comme nom@exemple.com.")
  ) {
    valid = false;
  }
  if (
    !checkPhoneIfFilled(
      profileForm.elements.phone,
      "Entrez un numero de telephone valide.",
    )
  ) {
    valid = false;
  }
  if (
    !checkUrlIfFilled(
      profileForm.elements.portfolio,
      "Entrez une adresse complete commencant par https://",
    )
  ) {
    valid = false;
  }
  if (
    !checkPositiveIfFilled(
      profileForm.elements.experienceYears,
      "Entrez un nombre d'annees valide.",
    )
  ) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(profileForm);
    return;
  }

  var email = emailField.value.trim().toLowerCase();
  var other = findUserByEmail(email);

  if (other && other.id !== currentUser.id) {
    showFieldError(
      emailField,
      "Cette adresse est deja utilisee par un autre compte.",
    );
    return;
  }

  var saved = updateUser(currentUser.id, {
    firstName: profileForm.elements.firstName.value.trim(),
    lastName: profileForm.elements.lastName.value.trim(),
    email: email,
    phone: profileForm.elements.phone.value.trim(),
    title: profileForm.elements.title.value.trim(),
    city: profileForm.elements.city.value,
    experienceYears: Number(profileForm.elements.experienceYears.value) || 0,
    availability: profileForm.elements.availability.value,
    portfolio: profileForm.elements.portfolio.value.trim(),
    bio: profileForm.elements.bio.value.trim(),
    skills: textToList(profileForm.elements.skills.value, ","),
  });

  if (!saved.success) {
    toastError(saved.message);
    return;
  }

  currentUser = saved.user;
  toastSuccess("Profil enregistre.");
  renderTopbarUser();
}

function onProfileReset(event) {
  event.preventDefault();
  fillProfileForm();
  toastInfo("Modifications annulees.");
}

function startCandidateProfile() {
  if (!guardRequire(ROLE_CANDIDATE)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  profileForm = document.querySelector("[data-profile-form]");
  if (!profileForm) {
    return;
  }

  fillProfileSelects();
  fillProfileForm();
  clearErrorsWhileTyping(profileForm);

  profileForm.addEventListener("submit", onProfileSubmit);
  profileForm.addEventListener("reset", onProfileReset);
}

startCandidateProfile();
