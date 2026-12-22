

function getAllUsers() {
  return storageReadList(KEY_USERS);
}

function saveAllUsers(users) {
  return storageWrite(KEY_USERS, users);
}

function findUserByEmail(email) {
  var wanted = String(email || "").trim().toLowerCase();
  var users = getAllUsers();

  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].email === wanted) {
      return users[i];
    }
  }
  return null;
}

function findUserById(id) {
  var users = getAllUsers();

  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].id === id) {
      return users[i];
    }
  }
  return null;
}

function registerUser(data) {
  if (findUserByEmail(data.email)) {
    return {
      success: false,
      message: "Un compte existe deja avec cette adresse email.",
      user: null
    };
  }

  var user = newUser(data);
  var users = getAllUsers();
  users.push(user);

  if (!saveAllUsers(users)) {
    return {
      success: false,
      message: "Impossible d'enregistrer le compte. Verifiez que votre navigateur autorise le stockage local.",
      user: null
    };
  }

  if (user.role === ROLE_CANDIDATE) {
    createEmptyCv(user);
  }

  sessionStart(user.id);
  return { success: true, message: "Compte cree.", user: user };
}

function loginUser(email, password) {
  var user = findUserByEmail(email);


  if (!user || user.password !== password) {
    return {
      success: false,
      message: "Adresse email ou mot de passe incorrect.",
      user: null
    };
  }

  sessionStart(user.id);
  return { success: true, message: "Connexion reussie.", user: user };
}

function logoutUser() {
  sessionEnd();
}

function updateUser(userId, changes) {
  var users = getAllUsers();

  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].id === userId) {
      var updated = newUser(copyWithChanges(users[i], changes));
      updated.id = users[i].id;
      users[i] = updated;
      saveAllUsers(users);
      return { success: true, message: "Profil mis a jour.", user: updated };
    }
  }
  return { success: false, message: "Utilisateur introuvable.", user: null };
}
