

/* Retrouve la zone des messages, et la cree au premier appel. */
function getToastStack() {
  var stack = document.querySelector(".toast-stack");
  if (stack) {
    return stack;
  }

  stack = document.createElement("div");
  stack.className = "toast-stack";
  document.body.appendChild(stack);
  return stack;
}

function toastIcon(type) {
  if (type === "success") {
    return "bi-check-circle-fill";
  }
  if (type === "error") {
    return "bi-exclamation-circle-fill";
  }
  return "bi-info-circle-fill";
}

function showToast(message, type, duration) {
  var toast = document.createElement("div");
  toast.className = "app-toast app-toast-" + type;
  toast.innerHTML =
    '<i class="bi ' + toastIcon(type) + '"></i>' +
    '<p class="mb-0">' + escapeHtml(message) + "</p>" +
    '<button class="app-toast-close" type="button">' +
      '<i class="bi bi-x-lg"></i>' +
    "</button>";

  getToastStack().appendChild(toast);
  toast.querySelector(".app-toast-close").addEventListener("click", onToastCloseClick);

  /* Le message disparait tout seul apres quelques secondes. */
  window.setTimeout(function () {
    hideToast(toast);
  }, duration);
}

function onToastCloseClick() {
  hideToast(this.parentNode);
}

function hideToast(toast) {
  if (toast && toast.parentNode) {
    toast.parentNode.removeChild(toast);
  }
}

function toastSuccess(message) {
  showToast(message, "success", 4000);
}

function toastError(message) {
  showToast(message, "error", 5000);
}

function toastInfo(message) {
  showToast(message, "info", 4000);
}
