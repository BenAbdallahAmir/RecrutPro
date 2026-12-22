
function getAllJobs() {
  return storageReadList(KEY_JOBS);
}

function saveAllJobs(jobs) {
  return storageWrite(KEY_JOBS, jobs);
}

function findJobById(id) {
  var jobs = getAllJobs();

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].id === id) {
      return jobs[i];
    }
  }
  return null;
}

function getOpenJobs() {
  var jobs = getAllJobs();
  var result = [];

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].status === "open") {
      result.push(jobs[i]);
    }
  }
  return result;
}

function getJobsByCompany(companyId) {
  var jobs = getAllJobs();
  var result = [];

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].companyId === companyId) {
      result.push(jobs[i]);
    }
  }
  result.sort(compareJobsByDate);
  return result;
}


function getFeaturedJobs(limit) {
  if (!limit) {
    limit = 4;
  }

  var jobs = getOpenJobs();
  jobs.sort(compareJobsByDate);

  var result = [];
  var i;

  for (i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].featured) {
      result.push(jobs[i]);
    }
  }
  for (i = 0; i < jobs.length; i = i + 1) {
    if (!jobs[i].featured) {
      result.push(jobs[i]);
    }
  }
  return result.slice(0, limit);
}

function searchJobs(criteria) {
  var jobs = getOpenJobs();
  var result = [];

  for (var i = 0; i < jobs.length; i = i + 1) {
    var job = jobs[i];

    if (criteria.keyword && !jobMatchesKeyword(job, criteria.keyword)) {
      continue;
    }
    if (criteria.city && job.city !== criteria.city) {
      continue;
    }
    if (criteria.category && job.category !== criteria.category) {
      continue;
    }
    if (!valueMatchesFilter(job.contractType, criteria.contractType)) {
      continue;
    }
    if (!valueMatchesFilter(job.workMode, criteria.workMode)) {
      continue;
    }
    if (!valueMatchesFilter(job.experienceLevel, criteria.experienceLevel)) {
      continue;
    }
    result.push(job);
  }
  return result;
}

function jobMatchesKeyword(job, keyword) {
  var haystack = normalizeText(
    job.title + " " + job.companyName + " " + job.city + " " +
    job.category + " " + job.skills.join(" ")
  );
  var words = normalizeText(keyword).split(" ");

  for (var i = 0; i < words.length; i = i + 1) {
    if (words[i] !== "" && haystack.indexOf(words[i]) === -1) {
      return false;
    }
  }
  return true;
}

function valueMatchesFilter(value, filter) {
  if (!filter || filter.length === 0) {
    return true;
  }
  if (Array.isArray(filter)) {
    return filter.indexOf(value) !== -1;
  }
  return value === filter;
}


function sortJobs(jobs, order) {
  var list = jobs.slice();

  if (order === "salary-desc") {
    list.sort(compareJobsBySalaryDesc);
  } else if (order === "salary-asc") {
    list.sort(compareJobsBySalaryAsc);
  } else {
    list.sort(compareJobsByDate);
  }
  return list;
}

function compareJobsByDate(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function compareJobsBySalaryDesc(a, b) {
  return (b.salaryMax || b.salaryMin) - (a.salaryMax || a.salaryMin);
}

function compareJobsBySalaryAsc(a, b) {
  return (a.salaryMin || a.salaryMax) - (b.salaryMin || b.salaryMax);
}

function addJob(data) {
  var job = newJob(data);
  var jobs = getAllJobs();
  jobs.push(job);

  if (!saveAllJobs(jobs)) {
    return { success: false, message: "Enregistrement impossible.", job: null };
  }
  return { success: true, message: "Offre publiee.", job: job };
}

function updateJob(jobId, changes) {
  var jobs = getAllJobs();

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].id === jobId) {
      var updated = newJob(copyWithChanges(jobs[i], changes));
      updated.id = jobs[i].id;
      updated.createdAt = jobs[i].createdAt;
      updated.updatedAt = new Date().toISOString();
      jobs[i] = updated;
      saveAllJobs(jobs);
      return { success: true, message: "Offre mise a jour.", job: updated };
    }
  }
  return { success: false, message: "Offre introuvable.", job: null };
}


function deleteJob(jobId) {
  var jobs = getAllJobs();
  var result = [];

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i].id !== jobId) {
      result.push(jobs[i]);
    }
  }

  saveAllJobs(result);
  deleteApplicationsByJob(jobId);
  return { success: true, message: "Offre supprimee." };
}

function toggleJobStatus(jobId) {
  var job = findJobById(jobId);
  if (!job) {
    return { success: false, message: "Offre introuvable.", job: null };
  }

  var nextStatus = "closed";
  if (job.status !== "open") {
    nextStatus = "open";
  }
  return updateJob(jobId, { status: nextStatus });
}


function countJobsWithValue(field, value) {
  var jobs = getOpenJobs();
  var count = 0;

  for (var i = 0; i < jobs.length; i = i + 1) {
    if (jobs[i][field] === value) {
      count = count + 1;
    }
  }
  return count;
}


function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}
