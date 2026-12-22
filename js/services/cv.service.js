
function getAllCvs() {
  return storageReadList(KEY_CVS);
}

function saveAllCvs(cvs) {
  return storageWrite(KEY_CVS, cvs);
}

function findCvByCandidate(candidateId) {
  var cvs = getAllCvs();

  for (var i = 0; i < cvs.length; i = i + 1) {
    if (cvs[i].candidateId === candidateId) {
      return cvs[i];
    }
  }
  return null;
}

function createEmptyCv(user) {
  var existing = findCvByCandidate(user.id);
  if (existing) {
    return existing;
  }

  var cv = newCv({
    candidateId: user.id,
    fullName: (user.firstName + " " + user.lastName).trim(),
    title: user.title,
    email: user.email,
    phone: user.phone,
    city: user.city
  });

  var cvs = getAllCvs();
  cvs.push(cv);
  saveAllCvs(cvs);
  return cv;
}

function saveCv(candidateId, changes) {
  var cvs = getAllCvs();
  var saved = null;

  for (var i = 0; i < cvs.length; i = i + 1) {
    if (cvs[i].candidateId === candidateId) {
      saved = newCv(copyWithChanges(cvs[i], changes));
      saved.candidateId = candidateId;
      saved.updatedAt = new Date().toISOString();
      cvs[i] = saved;
    }
  }

  if (!saved) {
    changes.candidateId = candidateId;
    saved = newCv(changes);
    cvs.push(saved);
  }

  if (!saveAllCvs(cvs)) {
    return { success: false, message: "Enregistrement impossible.", cv: null };
  }
  return { success: true, message: "CV enregistre.", cv: saved };
}


function addCvEntry(candidateId, listName, entry) {
  var cv = findCvByCandidate(candidateId);
  if (!cv) {
    return { success: false, message: "CV introuvable.", cv: null };
  }

  var list = cv[listName];
  list.push(newCvEntry(entry));

  var changes = {};
  changes[listName] = list;
  return saveCv(candidateId, changes);
}

function removeCvEntry(candidateId, listName, entryId) {
  var cv = findCvByCandidate(candidateId);
  if (!cv) {
    return { success: false, message: "CV introuvable.", cv: null };
  }

  var oldList = cv[listName];
  var newList = [];

  for (var i = 0; i < oldList.length; i = i + 1) {
    if (oldList[i].id !== entryId) {
      newList.push(oldList[i]);
    }
  }

  var changes = {};
  changes[listName] = newList;
  return saveCv(candidateId, changes);
}


function cvCompletion(cv) {
  if (!cv) {
    return 0;
  }

  var total = 10;
  var done = 0;

  if (cv.fullName) {
    done = done + 1;
  }
  if (cv.title) {
    done = done + 1;
  }
  if (cv.email) {
    done = done + 1;
  }
  if (cv.phone) {
    done = done + 1;
  }
  if (cv.city) {
    done = done + 1;
  }
  if (cv.summary) {
    done = done + 1;
  }
  if (cv.experiences.length > 0) {
    done = done + 1;
  }
  if (cv.educations.length > 0) {
    done = done + 1;
  }
  if (cv.skills.length > 0) {
    done = done + 1;
  }
  if (cv.languages.length > 0) {
    done = done + 1;
  }

  return Math.round((done / total) * 100);
}

function printCv() {
  window.print();
}
