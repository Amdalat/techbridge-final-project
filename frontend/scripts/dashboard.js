// const webTasks = [
//     {
//         id: 1,
//         title: "Build the TechBridge Homepage",
//         description: "Create a responsive homepage using HTML and CSS.",
//         details: "Build the TechBridge homepage with navigation, hero, program information, internship overview and footer.",
//         skills: "HTML, CSS and responsive design",
//         status: "Not Started"
//     },

//     {
//         id: 2,
//         title: "Build the TechBridge Programs Experience",
//         description: "Create a page introducing the available programs.",
//         details: "Present the Data Analytics and Web Development programs, their benefits, requirements and frequently asked questions.",
//         skills: "HTML, CSS, layouts and navigation",
//         status: "Not Started"
//     },

//     {
//         id: 3,
//         title: "Build the Internship Tasks Experience",
//         description: "Create an organised internship task roadmap.",
//         details: "Display the eight internship tasks using a timeline, task descriptions and difficulty information.",
//         skills: "HTML, CSS and structured layouts",
//         status: "Not Started"
//     },

//     {
//         id: 4,
//         title: "Build an Interactive Internship Roadmap",
//         description: "Make the internship roadmap interactive.",
//         details: "Use JavaScript to switch between internship tracks, generate tasks dynamically and filter tasks.",
//         skills: "JavaScript, arrays, objects and DOM manipulation",
//         status: "Not Started"
//     },

//     {
//         id: 5,
//         title: "Build the TechBridge Challenge Hub",
//         description: "Create a collection of practical learning challenges.",
//         details: "Build a Challenge Hub with dynamically generated challenges, track filters, difficulty filters and challenge details.",
//         skills: "JavaScript, filtering and event listeners",
//         status: "Not Started"
//     },

//     {
//         id: 6,
//         title: "Build an Interactive Intern Dashboard",
//         description: "Create a dashboard for tracking internship progress.",
//         details: "Build an interactive dashboard with task tracking, progress calculations, task filtering and a technology explorer.",
//         skills: "JavaScript, DOM manipulation and progress calculations",
//         status: "In Progress"
//     },

//     {
//         id: 7,
//         title: "Upcoming Internship Task",
//         description: "Details will be available when the task is introduced.",
//         details: "This task has not been officially introduced.",
//         skills: "To be announced",
//         status: "Not Started"
//     },

//     {
//         id: 8,
//         title: "Build the Complete TechBridge Internship Platform",
//         description: "Combine the internship features into a complete platform.",
//         details: "Integrate the different TechBridge pages and interactive features into one consistent experience.",
//         skills: "HTML, CSS, JavaScript and project integration",
//         status: "Not Started"
//     }
// ];

// const analyticsTasks = [
//     {
//         id: 1,
//         title: "Data Cleaning Basics",
//         description: "Clean a messy dataset using Google Sheets or Excel.",
//         details: "Identify and fix duplicate rows, blank cells, inconsistent formatting and incorrect data types.",
//         skills: "Excel, Google Sheets and data cleaning",
//         status: "Not Started"
//     },

//     {
//         id: 2,
//         title: "Formulas & Pivot Tables",
//         description: "Extract useful insights from a dataset.",
//         details: "Use spreadsheet formulas and Pivot Tables to answer questions and analyse data.",
//         skills: "Spreadsheet formulas and Pivot Tables",
//         status: "Not Started"
//     },

//     {
//         id: 3,
//         title: "Data Visualization",
//         description: "Create charts and a simple dashboard.",
//         details: "Present useful insights from a dataset using appropriate charts and visualisations.",
//         skills: "Charts, dashboards and data visualisation",
//         status: "Not Started"
//     },

//     {
//         id: 4,
//         title: "Introduction to SQL",
//         description: "Learn how to query databases using SQL.",
//         details: "Practice basic SQL queries and use them to answer real-world questions about data.",
//         skills: "SQL, SELECT, WHERE and ORDER BY",
//         status: "Not Started"
//     },

//     {
//         id: 5,
//         title: "SQL Joins & Aggregations",
//         description: "Analyse information across multiple tables.",
//         details: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG.",
//         skills: "SQL joins, grouping and aggregate functions",
//         status: "Not Started"
//     },

//     {
//         id: 6,
//         title: "Lookup Functions & Data Wrangling",
//         description: "Combine and organise related datasets.",
//         details: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
//         skills: "VLOOKUP, XLOOKUP and data wrangling",
//         status: "Not Started"
//     },

//     {
//         id: 7,
//         title: "Mini Analysis Project",
//         description: "Complete a small end-to-end data analysis project.",
//         details: "Combine data cleaning, formulas, Pivot Tables, charts and recommendations.",
//         skills: "Data cleaning, analysis and reporting",
//         status: "Not Started"
//     },

//     {
//         id: 8,
//         title: "Capstone Project",
//         description: "Complete a comprehensive data analysis project.",
//         details: "Combine spreadsheet analysis and SQL using at least two related tables.",
//         skills: "Spreadsheets, SQL and data analysis",
//         status: "Not Started"
//     }
// ];

// const API_URL = "http://localhost:3000/api/tasks";

const API_URL = "/api/tasks";

// let tasks = webTasks;
let tasks = [];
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
    updateProgress();
    taskGrid.innerHTML = "<p>Loading tasks...</p>";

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

// Escape text from the API before inserting it into HTML.
function escapeHTML(value) {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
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
                No matching results found.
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

    progressCircle.style.background = `conic-gradient(var(--progress-fill) ${percentage}%, var(--progress-empty) ${percentage}%)`;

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
async function completeTask(id, newStatus) {
    const task = tasks.find(task => {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    const track = selectedTrack;

    const status = newStatus || (task.status === "Completed" ? "Not Started" : "Completed");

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
    let usesList = "";

    tech.uses.forEach(use => {
        usesList += `<li>${use}</li>`;
    });

    technologyContent.innerHTML = `
        <h3>${tech.title}</h3>
        <p>${tech.description}</p>
        <h3>Common Uses and Technologies</h3>
        <ul>
            ${usesList}
        </ul>

        <a href="${tech.link}" target="_blank" rel="noopener noreferrer" class="button button-navy"> Learn More &rarr;</a>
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

// save progress
// function saveProgress() {
//     const taskProgress = tasks.map(task => {
//         return {
//             id: task.id,
//             status: task.status
//         };
//     });

//     localStorage.setItem("techbridge-progress-" + selectedTrack, JSON.stringify(taskProgress)); 
// }

// function loadProgress() {
//     const savedProgress = localStorage.getItem("techbridge-progress-" + selectedTrack);

//     if (savedProgress) {
//         const savedTasks = JSON.parse(savedProgress);

//         tasks.forEach(task => {
//             const savedTask = savedTasks.find(item => {
//                 return item.id === task.id;
//             });

//             if (savedTask) {
//                 task.status = savedTask.status;
//             }
//         });
//     }
// }

// The registered track is assigned by the backend.
taskSearch.addEventListener("input", displayTasks);

function logout() {
    localStorage.removeItem("token");
    window.location.replace("login.html");
}

document.getElementById("logout").addEventListener("click", logout);

async function apiFetch(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: { ...options.headers, Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    if (response.status === 401) logout();
    return response;
}

async function initializeDashboard() {
    if (!localStorage.getItem("token")) return logout();
    try {
        // const response = await apiFetch("http://localhost:3000/api/auth/me");
        const response = await apiFetch("/api/auth/me");
        if (!response.ok) throw new Error("Unable to load account");
        const user = await response.json();
        if (user.role === "admin") {
            window.location.replace("admin.html");
            return;
        }
        selectedTrack = user.track;
        document.getElementById("intern-name").textContent = user.name + "!";
        document.getElementById("code-name").textContent = JSON.stringify(user.name);
        document.getElementById("intern-track").textContent = user.track === "web dev" ? "Web Development" : "Data Analytics";
        loadTasks();
    } catch (error) {
        updateApiStatus(false);
        taskGrid.textContent = "Unable to load account. Please check the backend and refresh.";
    }
}

initializeDashboard();
displayTechnology("nextjs");