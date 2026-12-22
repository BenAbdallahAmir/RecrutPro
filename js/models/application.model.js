function newApplicationId() {
  return (
    "app-" +
    Date.now().toString(36) +
    "-" +
    Math.random().toString(36).substring(2, 7)
  );
}

function newApplication(data) {
  var input = data || {};
  var now = new Date().toISOString();
  var status = input.status || "pending";

  var history = input.history;
  if (!history) {
    history = [{ status: status, date: now }];
  }

  return {
    id: input.id || newApplicationId(),
    jobId: input.jobId || "",
    candidateId: input.candidateId || "",
    companyId: input.companyId || "",

    firstName: input.firstName || "",
    lastName: input.lastName || "",
    email: input.email || "",
    phone: input.phone || "",
    city: input.city || "",
    portfolio: input.portfolio || "",
    coverLetter: input.coverLetter || "",
    cvFileName: input.cvFileName || "",

    status: status,
    history: history,
    createdAt: input.createdAt || now,
    updatedAt: input.updatedAt || now,
  };
}
