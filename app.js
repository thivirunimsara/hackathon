const loginForm = document.getElementById("loginForm");
const statusMessage = document.getElementById("statusMessage");

// Check if already logged in (even offline)
const savedToken = localStorage.getItem("aegis_token");

if (savedToken) {
    // User already authenticated
    window.location.href = "home.html";
}

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        statusMessage.textContent = "Please fill in all fields.";
        return;
    }

    // FAKE token (later replaced with real one)
    const fakeToken = "TOKEN_" + new Date().getTime();

    // Save token locally for offline use
    localStorage.setItem("aegis_token", fakeToken);
    localStorage.setItem("aegis_user", email);

    statusMessage.style.color = "green";
    statusMessage.textContent = "Login successful. Redirecting...";

    setTimeout(() => {
        window.location.href = "home.html";
    }, 800);
});
