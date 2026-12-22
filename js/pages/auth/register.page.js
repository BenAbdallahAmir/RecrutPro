
var registerForm = null;

function showRoleFields(role) {
  var blocks = document.querySelectorAll("[data-role-fields]");

  for (var i = 0; i < blocks.length; i = i + 1) {
    var block = blocks[i];
    var isWanted = block.getAttribute("data-role-fields") === role;
    block.hidden = !isWanted;

    var fields = block.querySelectorAll("input, select, textarea");
    for (var j = 0; j < fields.length; j = j + 1) {
      fields[j].disabled = !isWanted;
    }
  }
}

function onRoleChange(event) {
  if (event.target.name === "role") {
    showRoleFields(event.target.value);
  }
}

function onRegisterSubmit(event) {
  event.preventDefault();

  var role = registerForm.elements.role.value;
  var emailField = registerForm.elements.email;
  var passwordField = registerForm.elements.password;
  var valid = true;

  if (!checkRequired(emailField, "Entrez votre adresse email.")) {
    valid = false;
  } else if (!checkEmail(emailField, "Entrez une adresse valide, comme nom@exemple.com.")) {
    valid = false;
  }

  if (!checkRequired(passwordField, "Choisissez un mot de passe.")) {
    valid = false;
  } else if (!checkMinLength(passwordField, 8, "Le mot de passe doit faire au moins 8 caracteres.")) {
    valid = false;
  }

  if (role === ROLE_COMPANY) {
    if (!checkRequired(registerForm.elements.companyName, "Entrez le nom de l'entreprise.")) {
      valid = false;
    }
  } else {
    if (!checkRequired(registerForm.elements.fullName, "Entrez votre nom complet.")) {
      valid = false;
    }
  }

  if (!valid) {
    focusFirstError(registerForm);
    return;
  }

  var attempt = registerUser(collectRegisterData(role));

  if (!attempt.success) {
    showFieldError(emailField, attempt.message);
    toastError(attempt.message);
    return;
  }

  if (role === ROLE_COMPANY) {
    replacePage("companyDashboard");
  } else {
    replacePage("candidateDashboard");
  }
}

function collectRegisterData(role) {
  var data = {
    role: role,
    email: registerForm.elements.email.value.trim(),
    password: registerForm.elements.password.value
  };

  if (role === ROLE_COMPANY) {
    data.companyName = registerForm.elements.companyName.value.trim();
    return data;
  }

  var words = registerForm.elements.fullName.value.trim().split(" ");
  data.firstName = words[0];
  data.lastName = words.slice(1).join(" ");
  return data;
}

function startRegisterPage() {
  if (guardRedirectIfLoggedIn()) {
    return;
  }

  registerForm = document.querySelector("[data-register-form]");
  if (!registerForm) {
    return;
  }

  clearErrorsWhileTyping(registerForm);
  showRoleFields(registerForm.elements.role.value);

  registerForm.addEventListener("change", onRoleChange);
  registerForm.addEventListener("submit", onRegisterSubmit);
}

startRegisterPage();
