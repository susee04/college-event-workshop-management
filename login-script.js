document.addEventListener("DOMContentLoaded", () => {
  // If already logged in → skip login page
  if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "index.html";
  }
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Always successful login (for demo)
  localStorage.setItem("isLoggedIn", "true");

  // Success alert
  const alertBox = document.createElement("div");
  alertBox.className = "alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-3";
  alertBox.style.zIndex = "9999";
  alertBox.textContent = "✅ Successfully Logged In!";
  document.body.appendChild(alertBox);

  // Redirect after 1.5 seconds
  setTimeout(() => {
    alertBox.remove();
    window.location.href = "index.html";
  }, 1500);
});

document.getElementById("googleBtn")?.addEventListener("click", function (e) {
  e.preventDefault();

  // Simulated Google login
  localStorage.setItem("isLoggedIn", "true");

  const alertBox = document.createElement("div");
  alertBox.className = "alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-3";
  alertBox.style.zIndex = "9999";
  alertBox.textContent = "✅ Logged in with Google!";
  document.body.appendChild(alertBox);

  setTimeout(() => {
    alertBox.remove();
    window.location.href = "index.html";
  }, 1500);
});
