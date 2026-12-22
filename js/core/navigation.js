var ROUTES = {
  home: "index.html",
  jobs: "pages/jobs/jobs.html",
  jobDetails: "pages/jobs/job-details.html",
  applicationSuccess: "pages/jobs/application-success.html",
  login: "pages/auth/login.html",
  register: "pages/auth/register.html",
  candidateDashboard: "pages/candidate/dashboard.html",
  candidateProfile: "pages/candidate/profile.html",
  candidateApplications: "pages/candidate/applications.html",
  candidateCv: "pages/candidate/cv.html",
  companyDashboard: "pages/company/dashboard.html",
  companyJobs: "pages/company/jobs.html",
  companyJobEditor: "pages/company/job-editor.html",
  companyApplications: "pages/company/applications.html",
  companyApplicationDetail: "pages/company/application-detail.html",
  companyInterviews: "pages/company/interviews.html",
  companyCandidates: "pages/company/candidates.html",
  companyProfile: "pages/company/profile.html",
  notFound: "404.html",
};

function basePath() {
  if (window.location.pathname.indexOf("/pages/") === -1) {
    return "";
  }
  return "../../";
}

/* Construit l'adresse d'une page, avec au besoin un parametre.
   Exemple : pageUrl("jobDetails", "id", "job-3") */
function pageUrl(routeName, paramName, paramValue) {
  var route = ROUTES[routeName];
  if (!route) {
    route = ROUTES.notFound;
  }

  var url = basePath() + route;
  if (paramName && paramValue) {
    url = url + "?" + paramName + "=" + encodeURIComponent(paramValue);
  }
  return url;
}

function goToPage(routeName, paramName, paramValue) {
  window.location.href = pageUrl(routeName, paramName, paramValue);
}


function replacePage(routeName, paramName, paramValue) {
  window.location.replace(pageUrl(routeName, paramName, paramValue));
}

/* Lit un parametre de l'adresse, par exemple ?id=job-3 */
function urlParam(name) {
  var query = window.location.search.substring(1);
  if (query === "") {
    return null;
  }

  var pairs = query.split("&");
  for (var i = 0; i < pairs.length; i = i + 1) {
    var pair = pairs[i].split("=");
    if (decodeURIComponent(pair[0]) === name) {
      return decodeURIComponent(pair[1] || "");
    }
  }
  return null;
}
