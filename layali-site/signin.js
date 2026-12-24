var STORAGE_USER = "layali_user_v1"; // same key as script.js
var feedback = document.getElementById("authFeedback");

function saveAndGoHome(user, message) {
  localStorage.setItem(STORAGE_USER, JSON.stringify(user));
  feedback.textContent = message;
  setTimeout(function () {
    window.location.href = "index.html";
  }, 650);
}

document.getElementById("googleAuthBtn").addEventListener("click", function () {
  // demo only: not a real Google login
  saveAndGoHome({ provider: "Google" }, "Connected with Google. Redirecting...");
});

document.getElementById("toggleLoginPass").addEventListener("click", function () {
  var input = document.getElementById("loginPassword");
  input.type = input.type === "password" ? "text" : "password";
});

document.getElementById("forgotLink").addEventListener("click", function (e) {
  e.preventDefault();
  feedback.textContent = "Password reset is not available in this demo.";
});

document.getElementById("signInForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var id = document.getElementById("loginEmail").value.trim();
  var pass = document.getElementById("loginPassword").value;
  if (!id || !pass) {
    feedback.textContent = "Please enter your email/phone and password.";
    return;
  }
  // DEMO ONLY: the backend must check the password and return the role
  if (id.toLowerCase() === "admin@layali.dz") {
    if (pass !== "admin1234") {
      feedback.textContent = "Wrong password.";
      return;
    }
    localStorage.setItem(STORAGE_USER, JSON.stringify({ name: "Admin", identifier: id, role: "admin" }));
    window.location.href = "admin/dashboard.html";
    return;
  }
  saveAndGoHome({ identifier: id, role: "client" }, "Signed in. Redirecting...");
});
