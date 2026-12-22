var criteria = {
  keyword: "",
  city: "",
  category: "",
  contractType: [],
  workMode: [],
  experienceLevel: [],
  sort: "recent",
};

var PAGE_SIZE = 5;
var currentPage = 1;

var searchForm = null;
var filtersForm = null;
var sortSelect = null;

/* --- Remplissage des listes et des cases a cocher ----------------------- */

function fillJobSelects() {
  var cities = document.querySelector('[data-options="cities"]');
  if (cities) {
    cities.innerHTML = selectOptionsHtml(
      CITIES,
      criteria.city,
      "Toutes les villes",
    );
  }

  var categories = document.querySelector('[data-options="categories"]');
  if (categories) {
    categories.innerHTML = selectOptionsHtml(
      CATEGORIES,
      criteria.category,
      "Tous les secteurs",
    );
  }
}

function fillCheckboxGroup(field, values) {
  var container = document.querySelector('[data-filter-group="' + field + '"]');
  if (!container) {
    return;
  }

  var html = "";
  for (var i = 0; i < values.length; i = i + 1) {
    var value = values[i];
    var id = "f-" + field + "-" + i;
    var count = countJobsWithValue(field, value);

    var checked = "";
    if (criteria[field].indexOf(value) !== -1) {
      checked = " checked";
    }

    html =
      html +
      '<div class="form-check filter-check">' +
      '<input class="form-check-input" type="checkbox" name="' +
      field +
      '" id="' +
      id +
      '" ' +
      'value="' +
      escapeHtml(value) +
      '"' +
      checked +
      ">" +
      '<label class="form-check-label" for="' +
      id +
      '">' +
      escapeHtml(value) +
      '<span class="filter-count">' +
      count +
      "</span>" +
      "</label>" +
      "</div>";
  }
  container.innerHTML = html;
}

function fillAllCheckboxes() {
  fillCheckboxGroup("contractType", CONTRACT_TYPES);
  fillCheckboxGroup("workMode", WORK_MODES);
  fillCheckboxGroup("experienceLevel", EXPERIENCE_LEVELS);
}

function renderJobs() {
  var jobs = sortJobs(searchJobs(criteria), criteria.sort);
  var total = getOpenJobs().length;
  var pageCount = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));

  if (currentPage > pageCount) {
    currentPage = pageCount;
  }

  var countBox = document.querySelector("[data-results-count]");
  if (jobs.length === total) {
    countBox.innerHTML = "<strong>" + total + "</strong> offres disponibles";
  } else {
    var plural = "";
    if (jobs.length > 1) {
      plural = "s";
    }
    countBox.innerHTML =
      "<strong>" + jobs.length + "</strong> offre" + plural + " sur " + total;
  }

  var resultsBox = document.querySelector("[data-results]");
  var paginationBox = document.querySelector("[data-pagination]");

  if (jobs.length === 0) {
    resultsBox.innerHTML = emptyStateHtml(
      "bi-search",
      "Aucune offre ne correspond",
      "Essayez un mot-cle plus large, une autre ville, ou retirez un filtre.",
      "",
      "",
    );
    paginationBox.innerHTML = "";
    return;
  }

  var start = (currentPage - 1) * PAGE_SIZE;
  var html = "";

  for (var i = start; i < start + PAGE_SIZE && i < jobs.length; i = i + 1) {
    html = html + jobRowHtml(jobs[i]);
  }

  resultsBox.innerHTML = html;
  paginationBox.innerHTML = paginationHtml(currentPage, pageCount);
  bindPaginationButtons();
}

/* --- Lecture des criteres --- */

function readUrlCriteria() {
  var keyword = urlParam("keyword");
  if (keyword) {
    criteria.keyword = keyword;
  }

  var city = urlParam("city");
  if (city) {
    criteria.city = city;
  }

  var category = urlParam("category");
  if (category) {
    criteria.category = category;
  }

  var sort = urlParam("sort");
  if (sort) {
    criteria.sort = sort;
  }
}

function readCheckedBoxes(field) {
  var boxes = filtersForm.querySelectorAll(
    'input[name="' + field + '"]:checked',
  );
  var values = [];

  for (var i = 0; i < boxes.length; i = i + 1) {
    values.push(boxes[i].value);
  }
  return values;
}

function readFilters() {
  criteria.contractType = readCheckedBoxes("contractType");
  criteria.workMode = readCheckedBoxes("workMode");
  criteria.experienceLevel = readCheckedBoxes("experienceLevel");
  criteria.category = filtersForm.elements.category.value;
}

/* --- Reactions aux actions de l'utilisateur ------------------------------ */

function onSearchSubmit(event) {
  event.preventDefault();
  currentPage = 1;
  renderJobs();
}

/* Recherche pendant la frappe, sans attendre la validation. */
function onKeywordInput(event) {
  criteria.keyword = event.target.value.trim();
  currentPage = 1;
  renderJobs();
}

function onCityChange(event) {
  criteria.city = event.target.value;
  currentPage = 1;
  renderJobs();
}

function onFiltersChange() {
  readFilters();
  currentPage = 1;
  renderJobs();
}

function onFiltersSubmit(event) {
  event.preventDefault();
  onFiltersChange();
  closeMobileFilters();
}

/* Remet tous les criteres a zero : recherche, filtres et tri. */
function resetAllFilters() {
  criteria.keyword = "";
  criteria.city = "";
  criteria.category = "";
  criteria.contractType = [];
  criteria.workMode = [];
  criteria.experienceLevel = [];
  criteria.sort = "recent";

  fillJobSelects();
  fillAllCheckboxes();

  if (searchForm) {
    searchForm.elements.keyword.value = "";
  }
  if (sortSelect) {
    sortSelect.value = "recent";
  }

  currentPage = 1;
  renderJobs();
  closeMobileFilters();
}

function onSortChange(event) {
  criteria.sort = event.target.value;
  currentPage = 1;
  renderJobs();
}

function onQuickSearchClick() {
  criteria.keyword = this.getAttribute("data-quick");
  searchForm.elements.keyword.value = criteria.keyword;
  currentPage = 1;
  renderJobs();
}

/* Les boutons de pagination sont refabriques a chaque affichage : il faut
   donc leur reattacher l'ecouteur apres chaque rendu. */
function bindPaginationButtons() {
  /* On cherche seulement dans la zone de pagination : la balise <body>
     porte elle aussi un attribut data-page. */
  var box = document.querySelector("[data-pagination]");
  var buttons = box.querySelectorAll("[data-page]");

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onPaginationClick);
  }
}

function onPaginationClick() {
  if (this.disabled) {
    return;
  }

  currentPage = Number(this.getAttribute("data-page"));
  renderJobs();
  document.querySelector(".jobs-listing").scrollIntoView({ block: "start" });
}

function closeMobileFilters() {
  var panel = document.getElementById("filtersPanel");
  if (!panel || !window.bootstrap) {
    return;
  }

  var offcanvas = window.bootstrap.Offcanvas.getInstance(panel);
  if (offcanvas) {
    offcanvas.hide();
  }
}

function startJobsPage() {
  searchForm = document.querySelector("[data-search-form]");
  filtersForm = document.querySelector("[data-filters-form]");
  sortSelect = document.querySelector("[data-sort]");

  readUrlCriteria();
  fillJobSelects();
  fillAllCheckboxes();

  if (searchForm) {
    searchForm.elements.keyword.value = criteria.keyword;
    searchForm.addEventListener("submit", onSearchSubmit);
    searchForm.elements.keyword.addEventListener("input", onKeywordInput);
    searchForm.elements.city.addEventListener("change", onCityChange);
  }

  if (filtersForm) {

    filtersForm.addEventListener("change", onFiltersChange);
    filtersForm.addEventListener("submit", onFiltersSubmit);
  }

  if (sortSelect) {
    sortSelect.value = criteria.sort;
    sortSelect.addEventListener("change", onSortChange);
  }

  var resetButtons = document.querySelectorAll("[data-reset-filters]");
  for (var r = 0; r < resetButtons.length; r = r + 1) {
    resetButtons[r].addEventListener("click", resetAllFilters);
  }

  var quickButtons = document.querySelectorAll("[data-quick]");
  for (var i = 0; i < quickButtons.length; i = i + 1) {
    quickButtons[i].addEventListener("click", onQuickSearchClick);
  }

  renderJobs();
}

startJobsPage();
