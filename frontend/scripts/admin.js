// const ADMIN_URL = "http://localhost:3000/api/admin/tasks";
const ADMIN_URL = "/api/admin/tasks";
const taskGrid = document.getElementById("admin-task-grid");
const taskForm = document.getElementById("task-form");
const message = document.getElementById("admin-message");
const trackButtons = document.querySelectorAll("#admin-tracks button");

let selectedTrack = "web dev";
let tasks = [];
let editingId = null;
let busy = false;

function logout() {
    localStorage.removeItem("token");
    window.location.replace("login.html");
}

async function apiFetch(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    if (response.status === 401) logout();
    if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Request failed");
    }

    return response.json();
}

function taskUrl(id = "") {
    return `${ADMIN_URL}${id ? "/" + id : ""}?track=${encodeURIComponent(selectedTrack)}`;
}

function setBusy(value) {
    busy = value;
    trackButtons.forEach(button => button.disabled = value);
    taskForm.querySelectorAll("input, textarea, button").forEach(element => {
        element.disabled = value;
    });
    taskGrid.querySelectorAll("button").forEach(button => button.disabled = value);
}

function displayTasks() {
    taskGrid.innerHTML = "";
    document.getElementById("admin-count").textContent = `${tasks.length} tasks`;

    if (!tasks.length) {
        taskGrid.textContent = "No tasks for this track yet.";
    }

    tasks.forEach(task => {
        const card = document.createElement("article");
        card.className = "dashboard-task-card";
        card.innerHTML = `
            <span class="task-number">TASK ${task.id}</span>
            <h3></h3>
            <p></p>
            <div class="task-btns">
                <button type="button" class="button button-lime">Edit</button>
                <button type="button" class="button button-border">Delete</button>
            </div>
        `;

        card.querySelector("h3").textContent = task.title;
        card.querySelector("p").textContent = task.description;
        const [editButton, deleteButton] = card.querySelectorAll("button");
        editButton.addEventListener("click", () => editTask(task));
        deleteButton.addEventListener("click", () => deleteTask(task));
        taskGrid.appendChild(card);
    });
}

async function loadTasks() {
    taskGrid.textContent = "Loading tasks...";
    document.getElementById("admin-count").textContent = "";
    tasks = [];

    try {
        tasks = await apiFetch(taskUrl());
        displayTasks();
    } catch (error) {
        taskGrid.textContent = "Unable to load tasks. Select a track to retry.";
        message.textContent = error.message;
    }
}

function resetForm() {
    editingId = null;
    taskForm.reset();
    document.getElementById("form-title").textContent = "Add a task";
    document.getElementById("save-task").textContent = "Add Task";
    document.getElementById("cancel-edit").hidden = true;
}

function editTask(task) {
    if (busy) return;
    editingId = task.id;

    ["title", "description", "details", "skills"].forEach(key => {
        taskForm.elements[key].value = task[key];
    });

    document.getElementById("form-title").textContent = `Edit Task ${task.id}`;
    document.getElementById("save-task").textContent = "Save Changes";
    document.getElementById("cancel-edit").hidden = false;
    taskForm.scrollIntoView({ block: "center" });
}

taskForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy) return;

    const data = Object.fromEntries(new FormData(taskForm));
    setBusy(true);

    try {
        await apiFetch(taskUrl(editingId), {
            method: editingId ? "PUT" : "POST",
            body: JSON.stringify(data)
        });
        message.textContent = editingId ? "Task updated." : "Task added.";
        resetForm();
        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        setBusy(false);
    }
});

async function deleteTask(task) {
    if (busy || !confirm(`Delete "${task.title}"? Intern progress for this task will also be removed.`)) return;
    setBusy(true);

    try {
        await apiFetch(taskUrl(task.id), { method: "DELETE" });
        message.textContent = "Task deleted.";
        resetForm();
        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        setBusy(false);
    }
}

trackButtons.forEach(button => {
    button.addEventListener("click", async () => {
        if (busy) return;
        selectedTrack = button.dataset.track;
        trackButtons.forEach(btn => btn.classList.toggle("active", btn === button));
        resetForm();
        message.textContent = "";
        setBusy(true);
        await loadTasks();
        setBusy(false);
    });
});

document.getElementById("cancel-edit").addEventListener("click", resetForm);
document.getElementById("logout").addEventListener("click", logout);

async function initializeAdmin() {
    if (!localStorage.getItem("token")) return logout();

    try {
        // const user = await apiFetch("http://localhost:3000/api/auth/me");
        const user = await apiFetch("/api/auth/me");

        if (user.role !== "admin") {
            window.location.replace("dashboard.html");
            return;
        }

        document.getElementById("admin-name").textContent = user.name + "!";
        document.getElementById("admin-panel").hidden = false;
        message.textContent = "";
        setBusy(true);
        await loadTasks();
        setBusy(false);
    } catch (error) {
        message.textContent = "Unable to verify account. Check the backend and refresh.";
    }
}

initializeAdmin();
