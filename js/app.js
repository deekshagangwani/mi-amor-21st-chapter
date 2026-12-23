
// MI AMOR — LOGIN & PAGE PROTECTION

const supabaseClient = window.supabase.createClient(
  window.APP_CONFIG.SUPABASE_URL,
  window.APP_CONFIG.SUPABASE_ANON_KEY
);

// Usernames connected to their Supabase accounts
const LOGIN_ACCOUNTS = {
  "shubh_bhargava": "shubhbhargava388@gmail.com",
  "deeksha": "deekshagangwani17@gmail.com"
};

document.addEventListener("DOMContentLoaded", async function () {

  const loginForm = document.getElementById("login-form");
  const logoutButton = document.getElementById("logout-btn");

  const path = window.location.pathname;

  const isLoginPage =
    path.endsWith("/index.html") ||
    path.endsWith("/mi-amor-21st-chapter/");

  const isNestedPage = path.includes("/pages/");

  // Check whether a user is logged in
  const { data: { session }, error } =
    await supabaseClient.auth.getSession();

  if (error) {
    console.error("Session check failed:", error.message);
  }

  // Protect every page except the login page
  if (!isLoginPage && !session) {
    window.location.replace(
      isNestedPage ? "../index.html" : "index.html"
    );
    return;
  }

  // If already logged in, don't show the login page again
  if (isLoginPage && session) {
    window.location.replace("home.html");
    return;
  }

  // Login functionality
  if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const username = document
        .getElementById("username")
        .value.trim().toLowerCase();

      const password = document
        .getElementById("password")
        .value;

      const email = LOGIN_ACCOUNTS[username];

      if (!email) {
        alert("Incorrect username. Please try again.");
        return;
      }

      const { error } =
        await supabaseClient.auth.signInWithPassword({
          email: email,
          password: password
        });

      if (error) {
        alert("Login failed. Please check your password.");
        console.error(error.message);
        return;
      }

      window.location.replace("home.html");
    });
  }

  
  // Logout functionality
  if (logoutButton) {
    logoutButton.addEventListener("click", async function (event) {
      event.preventDefault();

      logoutButton.disabled = true;

      try {
        // Delete the user's active Four in a Row rooms first
        const { error: roomError } =
          await supabaseClient.rpc("delete_my_connect_four_rooms");

        if (roomError) {
          throw roomError;
        }

        // Sign out only after room deletion succeeds
        const { error: logoutError } =
          await supabaseClient.auth.signOut();

        if (logoutError) {
          throw logoutError;
        }

        window.location.replace(
          isNestedPage ? "../index.html" : "index.html"
        );

      } catch (error) {
        console.error("Logout failed:", error.message);
        alert("Could not complete logout. Please try again.");
        logoutButton.disabled = false;
      }
    });
  }
});
// Register service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register(
        "/mi-amor-21st-chapter/service-worker.js",
        { scope: "/mi-amor-21st-chapter/" }
      );

      console.log("Mi Amor app is ready ❤️");

    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}
