function newUserId() {
  return "usr-" + Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 7);
}

function newUser(data) {
  var input = data || {};

  var role = ROLE_CANDIDATE;
  if (input.role === ROLE_COMPANY) {
    role = ROLE_COMPANY;
  }

  return {
    id: input.id || newUserId(),
    role: role,
    email: String(input.email || "").trim().toLowerCase(),
    password: input.password || "",
    createdAt: input.createdAt || new Date().toISOString(),

    firstName: input.firstName || "",
    lastName: input.lastName || "",
    title: input.title || "",
    phone: input.phone || "",
    city: input.city || "",
    experienceYears: input.experienceYears || 0,
    skills: input.skills || [],
    bio: input.bio || "",
    portfolio: input.portfolio || "",
    availability: input.availability || "",

    companyName: input.companyName || "",
    sector: input.sector || "",
    size: input.size || "",
    website: input.website || "",
    description: input.description || "",
    address: input.address || ""
  };
}

function userDisplayName(user) {
  if (!user) {
    return "";
  }
  if (user.role === ROLE_COMPANY) {
    return user.companyName || user.email;
  }

  var fullName = (user.firstName + " " + user.lastName).trim();
  return fullName || user.email;
}
