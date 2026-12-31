// const AUTH_URL = "http://localhost:3000/api/auth";
const AUTH_URL = "/api/auth";
const authForm = document.getElementById("auth-form");
const authMessage = document.getElementById("auth-message");

authForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const mode = authForm.dataset.mode;
    const data = Object.fromEntries(new FormData(authForm));
    const button = authForm.querySelector("button[type='submit']");
    button.disabled = true;
    authMessage.textContent = "Please wait...";

    try {
        const response = await fetch(`${AUTH_URL}/${mode}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || "Request failed");
        }
        if (mode === "register") {
            window.location.href = "login.html";
            return;
        }
        localStorage.setItem("token", result.token);
        window.location.href = result.user.role === "admin" ? "admin.html" : "dashboard.html";
    } catch (error) {
        authMessage.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});
