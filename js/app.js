// MI AMOR — LOGIN SYSTEM

const supabaseClient = window.supabase.createClient(
  window.APP_CONFIG.SUPABASE_URL,
  window.APP_CONFIG.SUPABASE_ANON_KEY
);

// Connect the chosen username to Shubh's Supabase account.
const LOGIN_ACCOUNTS = {
  "shubh_bhargava": "shubhbhargava388@gmail.com"
};

document.addEventListener("DOMContentLoaded", async function () {

  const loginForm = document.getElementById("login-form");

  // If already logged in, go to homepage.
  const { data: { session } } =
    await supabaseClient.auth.getSession();

  if (session && window.location.pathname.endsWith("/index.html")) {
    window.location.href = "home.html";
    return;
  }

  // Handle login.
  if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const username = document
        .getElementById("username")
        .value.trim()
        .toLowerCase();

      const password = document
        .getElementById("password")
        .value;

      const email = LOGIN_ACCOUNTS[username];

      if (!email) {
        alert("Incorrect username. Please try again.");
        return;
      }

      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email: email,
          password: password
        });

      if (error) {
        alert("Login failed. Please check your password.");
        console.error(error.message);
        return;
      }

      window.location.href = "home.html";
    });
  }

  // Handle logout buttons wherever present.
  const logoutButton = document.getElementById("logout-btn");

  if (logoutButton) {
    logoutButton.addEventListener("click", async function () {
      await supabaseClient.auth.signOut();
      window.location.href = "../index.html";
    });
  }

});
