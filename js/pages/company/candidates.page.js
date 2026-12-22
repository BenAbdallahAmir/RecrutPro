/* candidates.page.js : recherche de profils par mot-cle, ville et
   experience. */

var criteria = { keyword: "", city: "", minExperience: "" };
var candidatesForm = null;

function fillCandidateSelects() {
  var cities = document.querySelector('[data-options="cities"]');
  if (cities) {
    cities.innerHTML = selectOptionsHtml(CITIES, "", "Toutes les villes");
  }
}

function renderCandidates() {
  var container = document.querySelector("[data-candidates-list]");
  var countBox = document.querySelector("[data-candidates-count]");

  var candidates = searchCandidates(criteria);
  var total = getAllCandidates().length;

  if (candidates.length === total) {
    countBox.innerHTML = "<strong>" + total + "</strong> profils disponibles";
  } else {
    var plural = "";
    if (candidates.length > 1) {
      plural = "s";
    }
    countBox.innerHTML = "<strong>" + candidates.length + "</strong> profil" + plural + " sur " + total;
  }

  if (candidates.length === 0) {
    container.innerHTML = '<div class="col-12">' +
      emptyStateHtml(
        "bi-people",
        "Aucun profil trouve",
        "Essayez un mot-cle plus large ou retirez un filtre.",
        "",
        ""
      ) + "</div>";
    return;
  }

  var html = "";
  for (var i = 0; i < candidates.length; i = i + 1) {
    html = html + '<div class="col-md-6 col-xl-4">' + candidateCardHtml(candidates[i]) + "</div>";
  }
  container.innerHTML = html;
}

/* Le formulaire ne s'envoie pas : la recherche se fait pendant la frappe. */
function onCandidatesSubmit(event) {
  event.preventDefault();
  renderCandidates();
}

function onCandidatesInput(event) {
  var name = event.target.name;

  if (name === "keyword" || name === "city" || name === "minExperience") {
    criteria[name] = event.target.value.trim();
    renderCandidates();
  }
}

function startCompanyCandidates() {
  if (!guardRequire(ROLE_COMPANY)) {
    return;
  }

  dashboardInit();

  candidatesForm = document.querySelector("[data-candidates-form]");
  if (!candidatesForm) {
    return;
  }

  fillCandidateSelects();

  candidatesForm.addEventListener("submit", onCandidatesSubmit);
  candidatesForm.addEventListener("input", onCandidatesInput);
  candidatesForm.addEventListener("change", onCandidatesInput);

  renderCandidates();
}

startCompanyCandidates();
