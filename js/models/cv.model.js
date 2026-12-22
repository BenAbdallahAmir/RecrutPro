function newCvEntry(data) {
  var input = data || {};

  return {
    id: input.id || "ent-" + Math.random().toString(36).substring(2, 9),
    title: input.title || "",
    organization: input.organization || "",
    startDate: input.startDate || "",
    endDate: input.endDate || "",
    current: input.current === true,
    description: input.description || "",
  };
}

/* Remet chaque entree d'une liste a la bonne forme. */
function newCvEntryList(list) {
  var result = [];
  if (!list) {
    return result;
  }

  for (var i = 0; i < list.length; i = i + 1) {
    result.push(newCvEntry(list[i]));
  }
  return result;
}

function newCv(data) {
  var input = data || {};

  return {
    candidateId: input.candidateId || "",
    fullName: input.fullName || "",
    title: input.title || "",
    email: input.email || "",
    phone: input.phone || "",
    city: input.city || "",
    summary: input.summary || "",
    experiences: newCvEntryList(input.experiences),
    educations: newCvEntryList(input.educations),
    skills: input.skills || [],
    languages: input.languages || [],
    updatedAt: input.updatedAt || new Date().toISOString(),
  };
}
