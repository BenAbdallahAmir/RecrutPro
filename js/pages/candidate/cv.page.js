var currentUser = null;
var currentCv = null;
var cvForm = null;

function fillCvForm() {
  cvForm.elements.fullName.value = currentCv.fullName || "";
  cvForm.elements.title.value = currentCv.title || "";
  cvForm.elements.email.value = currentCv.email || "";
  cvForm.elements.phone.value = currentCv.phone || "";
  cvForm.elements.city.value = currentCv.city || "";
  cvForm.elements.summary.value = currentCv.summary || "";
  cvForm.elements.skills.value = currentCv.skills.join(", ");
  cvForm.elements.languages.value = currentCv.languages.join(", ");
}

function collectCvForm() {
  return {
    fullName: cvForm.elements.fullName.value.trim(),
    title: cvForm.elements.title.value.trim(),
    email: cvForm.elements.email.value.trim(),
    phone: cvForm.elements.phone.value.trim(),
    city: cvForm.elements.city.value.trim(),
    summary: cvForm.elements.summary.value.trim(),
    skills: textToList(cvForm.elements.skills.value, ","),
    languages: textToList(cvForm.elements.languages.value, ","),
  };
}

/* --- Experiences et formations -------------------------------------------
   Chaque entree est une petite carte avec ses propres champs. Les
   modifications sont enregistrees quand on quitte un champ. */

function entryCardHtml(entry, listName) {
  var id = escapeHtml(entry.id);
  var endDisabled = "";
  var currentChecked = "";

  if (entry.current) {
    endDisabled = " disabled";
    currentChecked = " checked";
  }

  return (
    '<article class="cv-entry" data-entry-id="' +
    id +
    '" data-list="' +
    escapeHtml(listName) +
    '">' +
    '<div class="cv-entry-head">' +
    '<p class="cv-entry-title">' +
    escapeHtml(entry.title || "Nouvelle entree") +
    "</p>" +
    '<button class="btn-icon" type="button" data-remove-entry="' +
    id +
    '" ' +
    'data-list="' +
    escapeHtml(listName) +
    '">' +
    '<i class="bi bi-trash"></i>' +
    "</button>" +
    "</div>" +
    '<div class="row g-2">' +
    '<div class="col-sm-6">' +
    '<label class="form-label" for="t-' +
    id +
    '">Intitule</label>' +
    '<input class="form-control" id="t-' +
    id +
    '" data-field="title" value="' +
    escapeHtml(entry.title) +
    '">' +
    "</div>" +
    '<div class="col-sm-6">' +
    '<label class="form-label" for="o-' +
    id +
    '">Organisation</label>' +
    '<input class="form-control" id="o-' +
    id +
    '" data-field="organization" value="' +
    escapeHtml(entry.organization) +
    '">' +
    "</div>" +
    '<div class="col-6">' +
    '<label class="form-label" for="s-' +
    id +
    '">Debut</label>' +
    '<input class="form-control" type="month" id="s-' +
    id +
    '" data-field="startDate" value="' +
    escapeHtml(entry.startDate) +
    '">' +
    "</div>" +
    '<div class="col-6">' +
    '<label class="form-label" for="e-' +
    id +
    '">Fin</label>' +
    '<input class="form-control" type="month" id="e-' +
    id +
    '" data-field="endDate" value="' +
    escapeHtml(entry.endDate) +
    '"' +
    endDisabled +
    ">" +
    "</div>" +
    '<div class="col-12"><div class="form-check">' +
    '<input class="form-check-input" type="checkbox" id="c-' +
    id +
    '" data-field="current"' +
    currentChecked +
    ">" +
    '<label class="form-check-label" for="c-' +
    id +
    '">En cours</label>' +
    "</div></div>" +
    '<div class="col-12">' +
    '<label class="form-label" for="d-' +
    id +
    '">Description</label>' +
    '<textarea class="form-control" id="d-' +
    id +
    '" data-field="description" rows="2">' +
    escapeHtml(entry.description) +
    "</textarea>" +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

function renderEntries(listName) {
  var container = document.querySelector(
    '[data-entry-list="' + listName + '"]',
  );
  if (!container) {
    return;
  }

  var entries = currentCv[listName];

  if (entries.length === 0) {
    container.innerHTML =
      '<p class="text-muted-warm small mb-0">Aucune entree pour le moment. Utilisez le bouton Ajouter.</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < entries.length; i = i + 1) {
    html = html + entryCardHtml(entries[i], listName);
  }
  container.innerHTML = html;
}

/* --- Apercu du CV --------------------------------------------------------- */

function entrySectionHtml(title, entries) {
  if (entries.length === 0) {
    return "";
  }

  var html =
    '<section class="cv-sheet-section"><h3>' + escapeHtml(title) + "</h3>";

  for (var i = 0; i < entries.length; i = i + 1) {
    var entry = entries[i];
    var period = escapeHtml(entry.startDate);

    if (entry.current) {
      period = period + " - aujourd'hui";
    } else if (entry.endDate) {
      period = period + " - " + escapeHtml(entry.endDate);
    }

    var description = "";
    if (entry.description) {
      description = "<p>" + escapeHtml(entry.description) + "</p>";
    }

    html =
      html +
      '<article class="cv-sheet-entry">' +
      '<div class="cv-sheet-entry-head">' +
      "<p><strong>" +
      escapeHtml(entry.title) +
      "</strong></p>" +
      '<p class="cv-sheet-period">' +
      period +
      "</p>" +
      "</div>" +
      '<p class="cv-sheet-org">' +
      escapeHtml(entry.organization) +
      "</p>" +
      description +
      "</article>";
  }
  return html + "</section>";
}

/* Transforme une liste en ligne de texte : "React · CSS · Git". */
function inlineListHtml(title, items) {
  if (items.length === 0) {
    return "";
  }

  var text = "";
  for (var i = 0; i < items.length; i = i + 1) {
    if (i > 0) {
      text = text + " &middot; ";
    }
    text = text + escapeHtml(items[i]);
  }

  return (
    '<section class="cv-sheet-section"><h3>' +
    escapeHtml(title) +
    "</h3>" +
    '<p class="cv-sheet-inline">' +
    text +
    "</p></section>"
  );
}

function renderCvPreview() {
  var preview = document.querySelector("[data-cv-preview]");
  if (!preview) {
    return;
  }

  var contact = [];
  if (currentCv.email) {
    contact.push(currentCv.email);
  }
  if (currentCv.phone) {
    contact.push(currentCv.phone);
  }
  if (currentCv.city) {
    contact.push(currentCv.city);
  }

  var contactHtml = "";
  for (var i = 0; i < contact.length; i = i + 1) {
    if (i > 0) {
      contactHtml = contactHtml + " &middot; ";
    }
    contactHtml = contactHtml + escapeHtml(contact[i]);
  }
  if (contactHtml !== "") {
    contactHtml = '<p class="cv-sheet-contact">' + contactHtml + "</p>";
  }

  var summary = "";
  if (currentCv.summary) {
    summary =
      '<section class="cv-sheet-section"><h3>Profil</h3><p>' +
      escapeHtml(currentCv.summary) +
      "</p></section>";
  }

  preview.innerHTML =
    '<header class="cv-sheet-head">' +
    "<h2>" +
    escapeHtml(currentCv.fullName || "Votre nom") +
    "</h2>" +
    '<p class="cv-sheet-title">' +
    escapeHtml(currentCv.title || "Votre titre") +
    "</p>" +
    contactHtml +
    "</header>" +
    summary +
    entrySectionHtml("Experiences", currentCv.experiences) +
    entrySectionHtml("Formations", currentCv.educations) +
    inlineListHtml("Competences", currentCv.skills) +
    inlineListHtml("Langues", currentCv.languages);
}

function reloadCv() {
  currentCv = findCvByCandidate(currentUser.id);
  renderEntries("experiences");
  renderEntries("educations");
  renderCvPreview();
  bindEntryEvents();
}

function onCvSubmit(event) {
  event.preventDefault();

  var valid = true;

  if (!checkRequired(cvForm.elements.fullName, "Entrez votre nom complet.")) {
    valid = false;
  }
  if (
    !checkEmailIfFilled(
      cvForm.elements.email,
      "Entrez une adresse email valide.",
    )
  ) {
    valid = false;
  }

  if (!valid) {
    focusFirstError(cvForm);
    return;
  }

  var saved = saveCv(currentUser.id, collectCvForm());
  if (!saved.success) {
    toastError(saved.message);
    return;
  }

  reloadCv();
  toastSuccess("CV enregistre.");

  var marker = document.querySelector("[data-cv-saved]");
  if (marker) {
    marker.textContent =
      "Enregistre a " + new Date().toLocaleTimeString("fr-FR").substring(0, 5);
  }
}

function onCvFormInput() {
  currentCv = newCv(copyWithChanges(currentCv, collectCvForm()));
  renderCvPreview();
}

function onAddEntryClick() {
  addCvEntry(currentUser.id, this.getAttribute("data-add-entry"), {});
  reloadCv();
}

function onRemoveEntryClick() {
  removeCvEntry(
    currentUser.id,
    this.getAttribute("data-list"),
    this.getAttribute("data-remove-entry"),
  );
  reloadCv();
  toastInfo("Entree supprimee.");
}

function onEntryFieldChange() {
  var card = this.closest("[data-entry-id]");
  if (!card) {
    return;
  }

  var listName = card.getAttribute("data-list");
  var entryId = card.getAttribute("data-entry-id");
  var fieldName = this.getAttribute("data-field");

  var value = this.value;
  if (this.type === "checkbox") {
    value = this.checked;
  }

  var list = currentCv[listName];
  for (var i = 0; i < list.length; i = i + 1) {
    if (list[i].id === entryId) {
      list[i][fieldName] = value;
      if (fieldName === "current" && value === true) {
        list[i].endDate = "";
      }
    }
  }

  var changes = {};
  changes[listName] = list;
  saveCv(currentUser.id, changes);
  reloadCv();
}

function bindEntryEvents() {
  var fields = document.querySelectorAll("[data-field]");
  for (var i = 0; i < fields.length; i = i + 1) {
    fields[i].addEventListener("change", onEntryFieldChange);
  }

  var removeButtons = document.querySelectorAll("[data-remove-entry]");
  for (var j = 0; j < removeButtons.length; j = j + 1) {
    removeButtons[j].addEventListener("click", onRemoveEntryClick);
  }
}

function startCvPage() {
  if (!guardRequire(ROLE_CANDIDATE)) {
    return;
  }

  currentUser = sessionUser();
  dashboardInit();

  currentCv = findCvByCandidate(currentUser.id);
  if (!currentCv) {
    currentCv = createEmptyCv(currentUser);
  }

  cvForm = document.querySelector("[data-cv-form]");
  if (!cvForm) {
    return;
  }

  fillCvForm();
  reloadCv();

  cvForm.addEventListener("submit", onCvSubmit);
  cvForm.addEventListener("input", onCvFormInput);
  clearErrorsWhileTyping(cvForm);

  var addButtons = document.querySelectorAll("[data-add-entry]");
  for (var i = 0; i < addButtons.length; i = i + 1) {
    addButtons[i].addEventListener("click", onAddEntryClick);
  }

  var exportButtons = document.querySelectorAll("[data-export-pdf]");
  for (var j = 0; j < exportButtons.length; j = j + 1) {
    exportButtons[j].addEventListener("click", printCv);
  }
}

startCvPage();
