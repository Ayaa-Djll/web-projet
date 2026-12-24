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

document.getElementById("signUpForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("regName").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var pass = document.getElementById("regPassword").value;
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = "Please enter your name and a valid email address.";
    return;
  }
  if (pass.length < 8) {
    feedback.textContent = "Password must be at least 8 characters.";
    return;
  }
  saveAndGoHome({ name: name, email: email }, "Account created for " + name + ". Redirecting...");
});
