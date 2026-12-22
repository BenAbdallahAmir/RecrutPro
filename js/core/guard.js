function guardReveal() {
  var hidden = document.querySelectorAll(".guarded");
  for (var i = 0; i < hidden.length; i = i + 1) {
    hidden[i].classList.remove("guarded");
  }
}

/* Adresse du tableau de bord correspondant au role. */
function dashboardRouteFor(user) {
  if (user.role === ROLE_COMPANY) {
    return "companyDashboard";
  }
  return "candidateDashboard";
}

/* Renvoie true si la page peut s'afficher, false si on redirige. */
function guardRequire(role) {
  var user = sessionUser();

  if (!user) {
    replacePage("login", "redirect", window.location.pathname);
    return false;
  }

  if (role && user.role !== role) {
    /* Connecte, mais dans le mauvais espace. */
    replacePage(dashboardRouteFor(user));
    return false;
  }

  guardReveal();
  return true;
}


function guardRedirectIfLoggedIn() {
  var user = sessionUser();
  if (!user) {
    return false;
  }
  replacePage(dashboardRouteFor(user));
  return true;
}
