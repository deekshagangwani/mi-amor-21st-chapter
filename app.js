// ======================================
// MI AMOR — THE 21ST CHAPTER
// Main Website Functionality
// ======================================

const config = window.APP_CONFIG;

const supabaseClient = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_ANON_KEY
);


// ======================================
// LOGIN FUNCTION
// ======================================

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document
            .getElementById("username")
            .value.trim()
            .toLowerCase();

        const password = document
            .getElementById("password")
            .value;

        const errorMessage =
            document.getElementById("login-error");

        errorMessage.textContent = "Opening your little universe...";

        if (!username || !password) {
            errorMessage.textContent =
                "Please enter both your username and password.";
            return;
        }

        const loginEmail =
            username + "@miamor-login.invalid";

        try {

            const { data, error } =
                await supabaseClient.auth.signInWithPassword({

                    email: loginEmail,
                    password: password

                });

            if (error) {
                errorMessage.textContent =
                    "Incorrect username or password. Try again ♥";
                return;
            }

            window.location.href = "home.html";

        } catch (error) {

            errorMessage.textContent =
                "Something went wrong. Please try again.";

        }

    });

}


// ======================================
// CHECK LOGIN STATUS
// ======================================

async function checkLogin() {

    const { data } =
        await supabaseClient.auth.getSession();

    const currentPage = window.location.pathname;

    if (!data.session) {

        if (
            currentPage.includes("home.html") ||
            currentPage.includes("/pages/")
        ) {

            window.location.href =
                currentPage.includes("/pages/")
                ? "../index.html"
                : "index.html";

        }

    }

}


// ======================================
// LOGOUT FUNCTION
// ======================================

async function logoutUser() {

    await supabaseClient.auth.signOut();

    window.location.href = "../index.html";

}


// ======================================
// INITIALISE WEBSITE
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    checkLogin();

    const logoutButton =
        document.getElementById("logout");

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            logoutUser
        );

    }

});
