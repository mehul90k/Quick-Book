
document.addEventListener("DOMContentLoaded", function () {

    // WELCOME SCREEN
    const welcomeScreen = document.getElementById("welcomeScreen");

    if (welcomeScreen) {
        setTimeout(function () {
            welcomeScreen.style.display = "none";
        }, 3000);
    }

    // SMOOTH SCROLL
    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // MOVIE SEARCH
    const movieSearch = document.getElementById("movieSearch");
    const noMovies = document.getElementById("noMovies");
    const searchBtn = document.getElementById("searchBtn");

    function searchMovies() {

        if (!movieSearch) return;

        const searchValue = movieSearch.value.toLowerCase().trim();
        let found = 0;

        document.querySelectorAll(".movie-card").forEach(card => {

            const heading = card.querySelector("h3");

            if (!heading) return;

            const movieName = heading.innerText.toLowerCase();

            if (movieName.includes(searchValue)) {
                card.style.display = "";
                found++;
            } else {
                card.style.display = "none";
            }
        });

        if (noMovies) {
            noMovies.style.display = found === 0 ? "block" : "none";
        }
    }

    if (movieSearch) {
        movieSearch.addEventListener("input", searchMovies);
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", searchMovies);
    }

    // BOOK NOW
    document.querySelectorAll(".movie-card button").forEach(button => {

        button.addEventListener("click", function () {

            const movieName = this.parentElement.querySelector("h3").innerText;

            window.location.href =
                "booking.html?movie=" + encodeURIComponent(movieName);

        });

    });

    // LOGIN POPUP
    const loginButton = document.getElementById("openLogin");
    const authPopup = document.getElementById("authPopup");
    const closeAuth = document.getElementById("closeAuth");

    if (loginButton && authPopup) {
        loginButton.addEventListener("click", function () {
            authPopup.style.display = "flex";
        });
    }

    if (closeAuth && authPopup) {
        closeAuth.addEventListener("click", function () {
            authPopup.style.display = "none";
        });
    }

    if (authPopup) {
        authPopup.addEventListener("click", function (e) {

            if (e.target === authPopup) {
                authPopup.style.display = "none";
            }

        });
    }

    // LOGIN / REGISTER TABS
    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    function showLogin() {

        if (loginForm) loginForm.style.display = "block";
        if (registerForm) registerForm.style.display = "none";

        if (loginTab) loginTab.classList.add("active");
        if (registerTab) registerTab.classList.remove("active");

    }

    function showRegister() {

        if (loginForm) loginForm.style.display = "none";
        if (registerForm) registerForm.style.display = "block";

        if (loginTab) loginTab.classList.remove("active");
        if (registerTab) registerTab.classList.add("active");

    }

    if (loginTab) loginTab.addEventListener("click", showLogin);
    if (registerTab) registerTab.addEventListener("click", showRegister);

    const goRegister = document.getElementById("goRegister");
    const goLogin = document.getElementById("goLogin");

    if (goRegister) goRegister.addEventListener("click", showRegister);
    if (goLogin) goLogin.addEventListener("click", showLogin);

    // LOGIN DEMO
    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            alert("Login demo! Backend is not connected yet.");
        });

    }

    // REGISTER DEMO
    if (registerForm) {

        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            alert("Registration demo! Backend is not connected yet.");
        });

    }

    // THEATRE BUTTONS
    document.querySelectorAll(".theatre-card button").forEach(button => {

        button.addEventListener("click", function () {

            const theatreName = this.parentElement.querySelector("h3").innerText;

            const moviesSection = document.getElementById("movies");

            if (moviesSection) {
                moviesSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

            alert(theatreName + " selected. Please choose a movie and click Book Now.");

        });

    });

});

// BOOK MOVIE FUNCTION
function bookMovie(button) {

    const movieName = button.parentElement.querySelector("h3").innerText;

    window.location.href =
        "booking.html?movie=" + encodeURIComponent(movieName);

}

    // BACKEND CONNECTION TEST
    fetch("http://localhost:8081/test")
        .then(response => response.text())
        .then(data => {
            console.log("Backend Connected:", data);
        })
        .catch(error => {
            console.error("Backend Connection Failed:", error);
        });