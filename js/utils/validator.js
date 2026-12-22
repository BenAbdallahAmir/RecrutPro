

var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var PHONE_PATTERN = /^[+0-9][0-9\s().-]{7,}$/;
var URL_PATTERN = /^https?:\/\/.+\..+/;

function isEmptyValue(value) {
  return String(value || "").trim() === "";
}

function isEmailValue(value) {
  return EMAIL_PATTERN.test(String(value || "").trim());
}

function isPhoneValue(value) {
  return PHONE_PATTERN.test(String(value || "").trim());
}

function isUrlValue(value) {
  return URL_PATTERN.test(String(value || "").trim());
}

function isPositiveNumber(value) {
  var number = Number(value);
  return !isNaN(number) && number > 0;
}

/* Retrouve le message d'erreur qui accompagne un champ. */
function findErrorBox(field) {
  var parent = field.closest(".form-group");
  if (!parent) {
    parent = field.parentElement;
  }
  if (!parent) {
    return null;
  }
  return parent.querySelector(".field-error");
}

/* Affiche une erreur sous un champ. */
function showFieldError(field, message) {
  if (!field) {
    return;
  }

  field.classList.add("is-invalid");

  var errorBox = findErrorBox(field);
  if (errorBox) {
    if (message) {
      errorBox.textContent = message;
    }
    errorBox.classList.add("is-shown");
  }
}

/* Efface l'erreur d'un champ. */
function clearFieldError(field) {
  if (!field) {
    return;
  }

  field.classList.remove("is-invalid");

  var errorBox = findErrorBox(field);
  if (errorBox) {
    errorBox.classList.remove("is-shown");
  }
}

/* Place le curseur sur le premier champ en erreur du formulaire. */
function focusFirstError(form) {
  var field = form.querySelector(".is-invalid");
  if (field) {
    field.focus();
  }
}

/* Efface le message des qu'un champ est corrige. */
function clearErrorsWhileTyping(form) {
  form.addEventListener("input", clearErrorOnEvent);
  form.addEventListener("change", clearErrorOnEvent);
}

function clearErrorOnEvent(event) {
  if (event.target.classList.contains("is-invalid")) {
    clearFieldError(event.target);
  }
}

/* --- Verifications pretes a l'emploi --- */

function checkRequired(field, message) {
  if (isEmptyValue(field.value)) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

function checkEmail(field, message) {
  if (!isEmailValue(field.value)) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

function checkPhone(field, message) {
  if (!isPhoneValue(field.value)) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

function checkMinLength(field, length, message) {
  if (String(field.value || "").trim().length < length) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

function checkChecked(field, message) {
  if (!field.checked) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

function checkEmailIfFilled(field, message) {
  if (isEmptyValue(field.value)) {
    clearFieldError(field);
    return true;
  }
  return checkEmail(field, message);
}

function checkPhoneIfFilled(field, message) {
  if (isEmptyValue(field.value)) {
    clearFieldError(field);
    return true;
  }
  return checkPhone(field, message);
}

function checkUrlIfFilled(field, message) {
  if (isEmptyValue(field.value) || isUrlValue(field.value)) {
    clearFieldError(field);
    return true;
  }
  showFieldError(field, message);
  return false;
}

function checkPositiveIfFilled(field, message) {
  if (isEmptyValue(field.value) || isPositiveNumber(field.value)) {
    clearFieldError(field);
    return true;
  }
  showFieldError(field, message);
  return false;
}
