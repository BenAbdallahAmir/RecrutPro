
function getAllInterviews() {
  return storageReadList(KEY_INTERVIEWS);
}

function saveAllInterviews(interviews) {
  return storageWrite(KEY_INTERVIEWS, interviews);
}

function getInterviewsByCompany(companyId) {
  var interviews = getAllInterviews();
  var result = [];

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].companyId === companyId) {
      result.push(interviews[i]);
    }
  }
  result.sort(compareInterviewsByDate);
  return result;
}

function getInterviewsByCandidate(candidateId) {
  var interviews = getAllInterviews();
  var result = [];

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].candidateId === candidateId) {
      result.push(interviews[i]);
    }
  }
  result.sort(compareInterviewsByDate);
  return result;
}

function getInterviewsByApplication(applicationId) {
  var interviews = getAllInterviews();
  var result = [];

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].applicationId === applicationId) {
      result.push(interviews[i]);
    }
  }
  return result;
}


function compareInterviewsByDate(a, b) {
  var dateA = new Date(a.date + "T" + (a.time || "00:00"));
  var dateB = new Date(b.date + "T" + (b.time || "00:00"));
  return dateA - dateB;
}


function addInterview(data) {
  var interview = newInterview(data);
  var interviews = getAllInterviews();
  interviews.push(interview);

  if (!saveAllInterviews(interviews)) {
    return { success: false, message: "Enregistrement impossible.", interview: null };
  }

  if (interview.applicationId) {
    updateApplicationStatus(interview.applicationId, "interview");
  }
  return { success: true, message: "Entretien planifie.", interview: interview };
}

function updateInterview(interviewId, changes) {
  var interviews = getAllInterviews();

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].id === interviewId) {
      var updated = copyWithChanges(interviews[i], changes);
      updated.id = interviews[i].id;
      interviews[i] = updated;
      saveAllInterviews(interviews);
      return { success: true, message: "Entretien mis a jour.", interview: updated };
    }
  }
  return { success: false, message: "Entretien introuvable.", interview: null };
}

function cancelInterview(interviewId) {
  return updateInterview(interviewId, { status: "cancelled" });
}

function markInterviewDone(interviewId) {
  return updateInterview(interviewId, { status: "done" });
}

function deleteInterviewsByApplication(applicationId) {
  var interviews = getAllInterviews();
  var result = [];

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].applicationId !== applicationId) {
      result.push(interviews[i]);
    }
  }
  saveAllInterviews(result);
}


function getUpcomingInterviews(companyId, limit) {
  var interviews = getInterviewsByCompany(companyId);
  var result = [];

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (isUpcomingInterview(interviews[i])) {
      result.push(interviews[i]);
    }
  }
  return result.slice(0, limit);
}


function isUpcomingInterview(interview) {
  if (interview.status !== "scheduled") {
    return false;
  }

  var today = new Date().setHours(0, 0, 0, 0);
  var date = new Date(interview.date).setHours(0, 0, 0, 0);
  return !isNaN(date) && date >= today;
}
