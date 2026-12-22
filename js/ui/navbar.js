/* Remplit la zone de droite : boutons de connexion, ou menu du compte. */
function renderNavbarActions() {
  var container = document.querySelector("[data-navbar-actions]");
  if (!container) {
    return;
  }

  var user = sessionUser();

  if (!user) {
    container.innerHTML =
      '<a class="btn btn-link-accent px-2" href="' + pageUrl("login") + '">Connexion</a>' +
      '<a class="btn btn-primary" href="' + pageUrl("register") + '">Creer un compte</a>';
    return;
  }

  var name = userDisplayName(user);
  var avatarClass = "avatar avatar-sm";
  var dashboardUrl = pageUrl("candidateDashboard");
  var profileUrl = pageUrl("candidateProfile");

  if (user.role === ROLE_COMPANY) {
    avatarClass = "avatar avatar-sm avatar-dark";
    dashboardUrl = pageUrl("companyDashboard");
    profileUrl = pageUrl("companyProfile");
  }

  container.innerHTML =
    '<div class="dropdown user-menu">' +
      '<button class="dropdown-toggle" type="button" data-bs-toggle="dropdown">' +
        '<span class="' + avatarClass + '">' + escapeHtml(getInitials(name)) + "</span>" +
        '<span class="d-none d-sm-inline">' + escapeHtml(truncateText(name, 20)) + "</span>" +
      "</button>" +
      '<ul class="dropdown-menu dropdown-menu-end">' +
        '<li><a class="dropdown-item" href="' + dashboardUrl + '">' +
          '<i class="bi bi-grid me-2"></i>Tableau de bord</a></li>' +
        '<li><a class="dropdown-item" href="' + profileUrl + '">' +
          '<i class="bi bi-person me-2"></i>Mon profil</a></li>' +
        '<li><hr class="dropdown-divider"></li>' +
        '<li><button class="dropdown-item" type="button" data-action="logout">' +
          '<i class="bi bi-box-arrow-right me-2"></i>Se deconnecter</button></li>' +
      "</ul>" +
    "</div>";

  bindLogoutButtons();
}

function renderTopbarUser() {
  var container = document.querySelector("[data-topbar-user]");
  if (!container) {
    return;
  }

  var user = sessionUser();
  if (!user) {
    return;
  }

  var name = userDisplayName(user);
  var avatarClass = "avatar avatar-sm";
  if (user.role === ROLE_COMPANY) {
    avatarClass = "avatar avatar-sm avatar-dark";
  }

  container.innerHTML =
    '<span class="' + avatarClass + '">' + escapeHtml(getInitials(name)) + "</span>" +
    '<span class="small fw-semibold">' + escapeHtml(truncateText(name, 22)) + "</span>";
}

function bindLogoutButtons() {
  var buttons = document.querySelectorAll('[data-action="logout"]');

  for (var i = 0; i < buttons.length; i = i + 1) {
    buttons[i].addEventListener("click", onLogoutClick);
  }
}

function onLogoutClick(event) {
  event.preventDefault();
  logoutUser();
  goToPage("home");
}

function navbarInit() {
  renderNavbarActions();
}

function dashboardInit() {
  renderTopbarUser();
  bindLogoutButtons();
}
