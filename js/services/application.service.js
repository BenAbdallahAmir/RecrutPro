
function getAllApplications() {
  return storageReadList(KEY_APPLICATIONS);
}

function saveAllApplications(applications) {
  return storageWrite(KEY_APPLICATIONS, applications);
}

function findApplicationById(id) {
  var applications = getAllApplications();

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].id === id) {
      return applications[i];
    }
  }
  return null;
}

function getApplicationsByCandidate(candidateId) {
  var applications = getAllApplications();
  var result = [];

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].candidateId === candidateId) {
      result.push(applications[i]);
    }
  }
  result.sort(compareApplicationsByDate);
  return result;
}

function getApplicationsByCompany(companyId) {
  var applications = getAllApplications();
  var result = [];

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].companyId === companyId) {
      result.push(applications[i]);
    }
  }
  result.sort(compareApplicationsByDate);
  return result;
}

function getApplicationsByJob(jobId) {
  var applications = getAllApplications();
  var result = [];

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].jobId === jobId) {
      result.push(applications[i]);
    }
  }
  return result;
}

function compareApplicationsByDate(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function hasApplied(candidateId, jobId) {
  var applications = getAllApplications();

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].candidateId === candidateId && applications[i].jobId === jobId) {
      return true;
    }
  }
  return false;
}

function addApplication(data) {
  var job = findJobById(data.jobId);
  if (!job) {
    return { success: false, message: "Cette offre n'existe plus.", application: null };
  }

  if (data.candidateId && hasApplied(data.candidateId, data.jobId)) {
    return {
      success: false,
      message: "Vous avez deja postule a cette offre.",
      application: null
    };
  }

  data.companyId = job.companyId;
  var application = newApplication(data);

  var applications = getAllApplications();
  applications.push(application);

  if (!saveAllApplications(applications)) {
    return { success: false, message: "Enregistrement impossible.", application: null };
  }
  return { success: true, message: "Candidature envoyee.", application: application };
}


function updateApplicationStatus(applicationId, status) {
  var applications = getAllApplications();

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].id === applicationId) {
      var application = applications[i];
      application.history.push({ status: status, date: new Date().toISOString() });
      application.status = status;
      application.updatedAt = new Date().toISOString();

      saveAllApplications(applications);
      return { success: true, message: "Statut mis a jour.", application: application };
    }
  }
  return { success: false, message: "Candidature introuvable.", application: null };
}

function deleteApplicationsByJob(jobId) {
  var applications = getAllApplications();
  var result = [];

  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].jobId === jobId) {
      deleteInterviewsByApplication(applications[i].id);
    } else {
      result.push(applications[i]);
    }
  }
  saveAllApplications(result);
}

function countApplicationsByStatus(applications) {
  var counts = {
    total: applications.length,
    pending: 0,
    reviewed: 0,
    interview: 0,
    accepted: 0,
    rejected: 0
  };

  for (var i = 0; i < applications.length; i = i + 1) {
    var status = applications[i].status;
    if (counts[status] !== undefined) {
      counts[status] = counts[status] + 1;
    }
  }
  return counts;
}


function filterApplicationsByStatus(applications, status) {
  if (!status) {
    return applications;
  }

  var result = [];
  for (var i = 0; i < applications.length; i = i + 1) {
    if (applications[i].status === status) {
      result.push(applications[i]);
    }
  }
  return result;
}
