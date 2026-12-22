
function sessionStart(userId) {
  storageWrite(KEY_SESSION, { userId: userId, startedAt: Date.now() });
}

function sessionEnd() {
  storageRemove(KEY_SESSION);
}

function sessionUserId() {
  var session = storageRead(KEY_SESSION, null);
  if (session && session.userId) {
    return session.userId;
  }
  return null;
}

/* Renvoie l'utilisateur connecte, ou null si personne ne l'est. */
function sessionUser() {
  var userId = sessionUserId();
  if (!userId) {
    return null;
  }

  var users = storageReadList(KEY_USERS);
  for (var i = 0; i < users.length; i = i + 1) {
    if (users[i].id === userId) {
      return users[i];
    }
  }

  /* L'identifiant ne correspond a personne : on ferme la session. */
  sessionEnd();
  return null;
}

function sessionIsLoggedIn() {
  return sessionUser() !== null;
}

function sessionIsCandidate() {
  var user = sessionUser();
  return user !== null && user.role === ROLE_CANDIDATE;
}

function sessionIsCompany() {
  var user = sessionUser();
  return user !== null && user.role === ROLE_COMPANY;
}
