let technologies = {};

const API_URL = "/api/tasks";

let tasks = [];
// let tasks = webTasks;
let selectedTrack = "web dev";


const taskGrid = document.getElementById("task-grid");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const remainingTasks = document.getElementById("remaining-tasks");

const progressPercentage = document.getElementById("progress-percentage");
const progressText = document.getElementById("progress-text");

const progressBar = document.getElementById("progress-bar");
const progressCircle = document.getElementById("progress-circle");

const currentTask = document.getElementById("current-task");
const internStatus = document.getElementById("intern-status");

const filterButtons = document.querySelectorAll(".tracker-section .filters button");

const taskModal = document.getElementById("task-modal");
const modalContent = document.getElementById("task-modal-content");
const closeModal = document.getElementById("close-modal");

const notification = document.getElementById("task-notification");

const technologyButtons = document.querySelectorAll(".filters.tech button");
const technologyContent = document.getElementById("technology-content");

const trackButtons = document.querySelectorAll(".track-selection button");
// const selectedTrack = document.getElementById("selected-track");
const taskSearch = document.getElementById("task-search");

let selectedFilter = "all";
let tasksLoaded = false;

function updateApiStatus(connected) {
    document.getElementById("api-status").textContent =
        connected ? "Backend Connected" : "Backend Offline";

    document.getElementById("api-dot").style.background =
        connected ? "var(--lime)" : "#ff6b6b";
}

async function loadTasks() {
    const track = selectedTrack;
    tasksLoaded = false;

    tasks = [];
    taskGrid.innerHTML = "<p>Loading tasks...</p>";
    updateProgress();

    try {
        const response = await apiFetch(`${API_URL}?track=${track}`);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const data = await response.json();

        if (track !== selectedTrack) return;

        tasks = data;
        tasksLoaded = true;

        updateApiStatus(true);

        displayTasks();
        updateProgress();

    } catch (error) {
        if (track !== selectedTrack) return;

        updateApiStatus(false);

        taskGrid.innerHTML = `
            <p class="empty-tasks">
                Unable to load tasks. Please try again.
            </p>
        `;
    }
}

function escapeHTML(value) {
    const span = document.createElement("span");
    span.textContent = value ?? "";
    return span.innerHTML.replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function safeLink(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" ? url.href : "#";
    } catch {
        return "#";
    }
}

// generatecards
function displayTasks() {
    if (!tasksLoaded) return;
    
    taskGrid.innerHTML = "";
    // let filteredTasks = tasks;

    // if (selectedFilter !== "all") {
    //     filteredTasks = tasks.filter(task => {
    //         return task.status.toLowerCase() === selectedFilter;
    //     });
    // }
    
    const search = taskSearch.value.toLowerCase().trim();

    let filteredTasks = tasks.filter(task => {
        const matchesStatus = selectedFilter === "all" || task.status.toLowerCase() === selectedFilter;
        const matchesSearch = task.title.toLowerCase().includes(search) || task.description.toLowerCase().includes(search) || task.skills.toLowerCase().includes(search);

        return matchesStatus && matchesSearch;
    });




    if (filteredTasks.length === 0) {
        taskGrid.innerHTML = `
            <p class="empty-tasks">
                No tasks found in this category.
            </p>
        `;

        return;
    }

    filteredTasks.forEach(task => {
        const statusClass = task.status.toLowerCase().replaceAll(" ", "-");

        let completeButton = `
            <button class="button ${task.status === "Completed" ? "button-border" : "button-lime"}" onclick="completeTask(${task.id})"> ${task.status === "Completed" ? "Mark as Incomplete" : "Mark as Completed"}</button>`;

        taskGrid.innerHTML += `
            <article class="dashboard-task-card ${statusClass}">
                <div class="task-card-heading">
                    <span class="task-number">TASK ${task.id}</span>
                    <span class="task-status ${statusClass}">${task.status}</span>
                </div>

                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.description)}</p>

                <div class="task-btns">
                    <button class="button button-border" onclick="showTaskDetails(${task.id})">View Task</button>
                    ${completeButton}
                </div>
            </article>
        `;
    });
}

// show progress bar
function displayProgressBar() {
    progressBar.innerHTML = "";
    tasks.forEach(task => {
        const statusClass = task.status.toLowerCase().replaceAll(" ", "-");
        progressBar.innerHTML += `
            <div class="progress-segment ${statusClass}"
                title="Task ${task.id}: ${task.status}">
            </div>
        `;
    });
}

// change progress
function updateProgress() {
    const total = tasks.length;

    const completed = tasks.filter(task => {
        return task.status === "Completed";
    }).length;

    const remaining = total - completed;
    const percentage = total ? Number((completed / total * 100).toFixed(2)) : 0;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    remainingTasks.textContent = remaining;
    progressPercentage.textContent = percentage + "%";
    progressText.textContent = `${completed} / ${total} Tasks Completed`;

    progressCircle.style.background = `conic-gradient(var(--navy) ${percentage}%, #dce2e8 ${percentage}%)`;

    displayProgressBar();

    const activeTask = tasks.find(task => {
        return task.status === "In Progress";
    });

    const nextTask = tasks.find(task => {
        return task.status === "Not Started";
    });

    if (!total) {
        currentTask.textContent = "No tasks available";
    } else if (activeTask) {
        currentTask.textContent = activeTask.title;
    } else if (nextTask) {
        currentTask.textContent = nextTask.title;
    } else {
        currentTask.textContent = "All tasks completed!";
    }

    if (total > 0 && completed === total) {
        internStatus.textContent = "Internship Completed";
    } else {
        internStatus.textContent = "Internship In Progress";
    }
}

// mark as completed
// function completeTask(id) {
//     const task = tasks.find(task => {
//         return task.id === id;
//     });

//     if (!task) {
//         return;
//     }

//     if (task.status === "Completed") {
//         task.status = "Not Started";
//         notification.textContent = `Task ${id} marked as incomplete!`;
//     } else {
//         task.status = "Completed";
//         notification.textContent = `Task ${id} completed successfully!`;
//     }

//     const activeTask = tasks.find(task => {
//         return task.status === "In Progress";
//     });

//     if (!activeTask) {
//         const nextTask = tasks.find(task => {
//             return task.status === "Not Started";
//         });

//         if (nextTask) {
//             nextTask.status = "In Progress";
//         }
//     }

//     saveProgress();
//     displayTasks();
//     updateProgress();
// }
async function completeTask(id) {
    const task = tasks.find(task => {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    const track = selectedTrack;

    const status = task.status === "Completed"
        ? "Not Started"
        : "Completed";

    try {
        const response = await apiFetch(`${API_URL}/${id}?track=${track}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        const updatedTask = await response.json();

        if (track !== selectedTrack) return;

        task.status = updatedTask.status;

        notification.textContent = "Task updated successfully!";

        displayTasks();
        updateProgress();

    } catch (error) {
        notification.textContent = "Unable to update task.";
    }
}

// filtering
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedFilter = button.dataset.filter;

        displayTasks();
    });
});

// view details
// function showTaskDetails(id) {
//     const task = tasks.find(task => {
//         return task.id === id;
//     });

//     if (!task) {
//         return;
//     }
async function showTaskDetails(id) {
    const track = selectedTrack;

    try {
        const response = await apiFetch(`${API_URL}/${id}?track=${track}`);

        if (!response.ok) {
            throw new Error("Unable to load task");
        }

        const task = await response.json();

        if (track !== selectedTrack) return;

        const statusClass = task.status.toLowerCase().replaceAll(" ", "-");

        modalContent.innerHTML = `
            <p><strong>TASK ${task.id}</strong> <span class="task-status ${statusClass}" style="margin-left: 20px;">${task.status}</span></p>

            <h2>${escapeHTML(task.title)}</h2>
            
            <h3>Overview</h3>
            <p>${escapeHTML(task.description)}</p>

            <h3>Task Details</h3>
            <p>${escapeHTML(task.details)}</p>

            <h3>Skills Covered</h3>
            <p>${escapeHTML(task.skills)}</p>
        `;

        taskModal.showModal();
    } catch (error) {
        notification.textContent = "Unable to load task details.";
    }
}

closeModal.addEventListener("click", () => {
    taskModal.close();
});

taskModal.addEventListener("click", function(event) {
  if (event.target === taskModal) {
    taskModal.close();
  }
});

// generate tech
function displayTechnology(technology) {
    const tech = technologies[technology];
    if (!tech) return;
    let usesList = "";

    tech.uses.forEach(use => {
        usesList += `<li>${escapeHTML(use)}</li>`;
    });

    technologyContent.innerHTML = `
        <h3>${escapeHTML(tech.title)}</h3>
        <p>${escapeHTML(tech.description)}</p>
        <h3>Common Uses and Technologies</h3>
        <ul>
            ${usesList}
        </ul>

        <a href="${escapeHTML(safeLink(tech.link))}" target="_blank" rel="noopener noreferrer" class="button button-navy"> Learn More &rarr;</a>
    `;
}

technologyButtons.forEach(button => {
    button.addEventListener("click", () => {
        technologyButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTechnology(button.dataset.tech);
    });
});

// pick track
trackButtons.forEach(button => {
    button.addEventListener("click", () => {
        trackButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedTrack = button.dataset.filter;

        loadTasks();

    });
});


taskSearch.addEventListener("input", displayTasks);

async function apiFetch(url, options = {}) {
    const token = localStorage.getItem("token");
    const response = await fetch(url, {
        ...options,
        headers: { ...options.headers, Authorization: `Bearer ${token}` }
    });

    if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.replace("login.html");
    }

    return response;
}

async function loadLearningContent() {
    try {
        const response = await fetch("/api/content/technologies");
        if (!response.ok) throw new Error("Unable to load technologies");
        technologies = await response.json();
        const active = document.querySelector(".filters.tech button.active");
        displayTechnology(active?.dataset.tech || "nextjs");
    } catch (error) {
        technologyContent.textContent = "Unable to load technologies. Please try again.";
    }

    try {
        const response = await fetch("/api/content/challenges");
        if (!response.ok) return;
        const challenges = await response.json();
        document.querySelector(".challenge-banner-stats h2").textContent = challenges.length;
    } catch (error) {
        console.error("Unable to load challenge count");
    }
}

async function initializeDashboard() {
    if (!localStorage.getItem("token")) {
        return logout();
    }

    try {
        const response = await apiFetch("/api/auth/me");

        if (!response.ok) {
            throw new Error("Unable to load account");
        }

        const user = await response.json();

        if (user.role === "admin") {
            window.location.replace("admin.html");
            return;
        }

        selectedTrack = user.track;

        document.getElementById("intern-name").textContent = user.name + "!";

        document.getElementById("code-name").textContent = JSON.stringify(user.name);

        document.getElementById("intern-track").textContent =
            user.track === "web dev"
                ? "Web Development"
                : "Data Analytics";

        trackButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === selectedTrack
            );
        });

        loadTasks();
        loadLearningContent();

    } catch (error) {
        console.error(error);

        updateApiStatus(false);
        taskGrid.textContent = "Unable to load account. Please try again.";
    }
}

initializeDashboard();

function logout() {
    localStorage.removeItem("token");
    window.location.replace("login.html");
}

document.getElementById("logout").addEventListener("click", logout);