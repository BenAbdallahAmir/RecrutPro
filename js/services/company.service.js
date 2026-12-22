
function getAllCompanies() {
  var users = getAllUsers();
  var result = [];

  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].role === ROLE_COMPANY) {
      result.push(users[i]);
    }
  }
  return result;
}

function findCompanyById(id) {
  var user = findUserById(id);
  if (user && user.role === ROLE_COMPANY) {
    return user;
  }
  return null;
}

function getCompanyStats(companyId) {
  var jobs = getJobsByCompany(companyId);
  var openJobs = 0;

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].status === "open") {
      openJobs = openJobs + 1;
    }
  }

  var applications = getApplicationsByCompany(companyId);
  var counts = countApplicationsByStatus(applications);
  var interviews = getUpcomingInterviews(companyId, 99);

  return {
    jobs: jobs.length,
    openJobs: openJobs,
    applications: counts.total,
    pending: counts.pending,
    interviews: interviews.length,
    accepted: counts.accepted
  };
}

function countApplicationsByJob(companyId) {
  var applications = getApplicationsByCompany(companyId);
  var counts = {};

  for (var i = 0; i < applications.length; i = i + 1) {
    var jobId = applications[i].jobId;
    if (counts[jobId]) {
      counts[jobId] = counts[jobId] + 1;
    } else {
      counts[jobId] = 1;
    }
  }
  return counts;
}
