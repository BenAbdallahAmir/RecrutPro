
function newInterviewId() {
  return "itw-" + Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 7);
}

function newInterview(data) {
  var input = data || {};

  return {
    id: input.id || newInterviewId(),
    applicationId: input.applicationId || "",
    jobId: input.jobId || "",
    candidateId: input.candidateId || "",
    companyId: input.companyId || "",
    date: input.date || "",
    time: input.time || "",
    mode: input.mode || "Sur site",
    location: input.location || "",
    notes: input.notes || "",
    status: input.status || "scheduled",
    createdAt: input.createdAt || new Date().toISOString()
  };
}
