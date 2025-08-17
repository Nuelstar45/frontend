// Sauvegarde utilisateur (fake en localStorage)
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const currentUser = document.getElementById("currentUser");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      localStorage.setItem("user", JSON.stringify({ username, email, password }));
      alert("Inscription réussie !");
      window.location.href = "connexion.html";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      const user = JSON.parse(localStorage.getItem("user"));

      if (user && user.email === email && user.password === password) {
        localStorage.setItem("loggedIn", true);
        window.location.href = "dashboard.html";
      } else {
        alert("Email ou mot de passe incorrect !");
      }
    });
  }

  if (currentUser) {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) currentUser.textContent = user.username;
  }
});

// Déconnexion
function logout() {
  localStorage.removeItem("loggedIn");
}

// Parrainage
function copyReferral() {
  const referral = "https://knowdo.com/register?ref=" + Date.now();
  const input = document.getElementById("referralLink");
  input.value = referral;
  input.select();
  document.execCommand("copy");
  alert("Lien copié !");
}