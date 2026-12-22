
function newJobId() {
  return "job-" + Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 7);
}

function newJob(data) {
  var input = data || {};

  return {
    id: input.id || newJobId(),
    companyId: input.companyId || "",
    companyName: input.companyName || "",
    title: input.title || "",
    category: input.category || "",
    city: input.city || "",
    contractType: input.contractType || "",
    workMode: input.workMode || "",
    experienceLevel: input.experienceLevel || "",
    salaryMin: Number(input.salaryMin) || 0,
    salaryMax: Number(input.salaryMax) || 0,
    description: input.description || "",

    missions: input.missions || [],
    requirements: input.requirements || [],
    skills: input.skills || [],
    benefits: input.benefits || [],

    status: input.status || "open",
    featured: input.featured === true,
    deadline: input.deadline || "",
    createdAt: input.createdAt || new Date().toISOString(),
    updatedAt: input.updatedAt || new Date().toISOString()
  };
}
