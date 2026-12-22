
function getAllCandidates() {
  var users = getAllUsers();
  var result = [];

  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].role === ROLE_CANDIDATE) {
      result.push(users[i]);
    }
  }
  return result;
}

function findCandidateById(id) {
  var user = findUserById(id);
  if (user && user.role === ROLE_CANDIDATE) {
    return user;
  }
  return null;
}

function getCandidateStats(candidateId) {
  var applications = getApplicationsByCandidate(candidateId);
  var counts = countApplicationsByStatus(applications);

  var interviews = getInterviewsByCandidate(candidateId);
  var scheduled = 0;

  for (var i = 0; i < interviews.length; i = i + 1) {
    if (interviews[i].status === "scheduled") {
      scheduled = scheduled + 1;
    }
  }

  return {
    applications: counts.total,
    pending: counts.pending,
    interviews: scheduled,
    accepted: counts.accepted
  };
}

function searchCandidates(criteria) {
  var candidates = getAllCandidates();
  var result = [];

  for (var i = 0; i < candidates.length; i = i + 1) {
    var candidate = candidates[i];

    if (criteria.keyword && !candidateMatchesKeyword(candidate, criteria.keyword)) {
      continue;
    }
    if (criteria.city && candidate.city !== criteria.city) {
      continue;
    }
    if (criteria.minExperience) {
      if (Number(candidate.experienceYears || 0) < Number(criteria.minExperience)) {
        continue;
      }
    }
    result.push(candidate);
  }
  return result;
}

function candidateMatchesKeyword(candidate, keyword) {
  var haystack = normalizeText(
    candidate.firstName + " " + candidate.lastName + " " +
    candidate.title + " " + candidate.city + " " +
    candidate.skills.join(" ")
  );
  var words = normalizeText(keyword).split(" ");

  for (var i = 0; i < words.length; i = i + 1) {
    if (words[i] !== "" && haystack.indexOf(words[i]) === -1) {
      return false;
    }
  }
  return true;
}
