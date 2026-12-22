var loginForm = null;

function onLoginSubmit(event) {
  event.preventDefault();

  var emailField = loginForm.elements.email;
  var passwordField = loginForm.elements.password;
  var valid = true;

  if (!checkRequired(emailField, "Entrez votre adresse email.")) {
    valid = false;
  } else if (!checkEmail(emailField, "Entrez une adresse valide, comme nom@exemple.com.")) {
    valid = false;
  }

  if (!checkRequired(passwordField, "Entrez votre mot de passe.")) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(loginForm);
    return;
  }

  var attempt = loginUser(emailField.value.trim(), passwordField.value);

  if (!attempt.success) {
    showFieldError(passwordField, attempt.message);
    toastError(attempt.message);
    return;
  }

  redirectAfterLogin(attempt.user);
}

function redirectAfterLogin(user) {
  var wanted = urlParam("redirect");

  if (wanted && wanted.charAt(0) === "/" && wanted.indexOf("//") !== 0) {
    window.location.href = wanted;
    return;
  }

  if (user.role === ROLE_COMPANY) {
    replacePage("companyDashboard");
  } else {
    replacePage("candidateDashboard");
  }
}

function startLoginPage() {
  /* Une personne deja connectee n'a rien a faire ici. */
  if (guardRedirectIfLoggedIn()) {
    return;
  }

  loginForm = document.querySelector("[data-login-form]");
  if (!loginForm) {
    return;
  }

  clearErrorsWhileTyping(loginForm);
  loginForm.addEventListener("submit", onLoginSubmit);
}

startLoginPage();
