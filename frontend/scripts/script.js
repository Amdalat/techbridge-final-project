let roadmap = null;
let activeTrack = "web";

const timeline = document.querySelector(".task-timeline");
const selectedTrack = document.querySelector("#selected-track");
const analyticsBtn = document.querySelector("#analytics-btn");
const webBtn = document.querySelector("#web-btn");

const filterButtons = document.querySelectorAll(".status-filters button");

let currentFilter = "all";

// current day
const startDate = "2026-12-03";

const start = new Date(startDate + "T00:00:00");
const today = new Date();

const startUTC = Date.UTC(
  start.getFullYear(), start.getMonth(), start.getDate()
);

const todayUTC = Date.UTC(
  today.getFullYear(), today.getMonth(), today.getDate()
);

const currentDay = Math.floor((todayUTC - startUTC) / 86400000) + 1;

// filtering
function filterTasks() {
  const tasks = document.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    task.hidden =
      currentFilter !== "all" &&
      task.dataset.status !== currentFilter;
  });
}

function escapeHTML(value) {
  const span = document.createElement("span");
  span.textContent = value ?? "";
  return span.innerHTML;
}

// generate the tasks
function displayTasks(track) {
  activeTrack = track;
  if (!roadmap) return;
  let tasks;

  if (track === "analytics") {
    tasks = roadmap.analytics;
    selectedTrack.textContent = "Data Analytics";
  } else {
    tasks = roadmap.web;
    selectedTrack.textContent = "Web Development";
  }

  timeline.innerHTML = "";

  let currentTask = null;

  tasks.forEach((task, index) => {
    const item = document.createElement("li");

    item.className = "task-item";
    item.dataset.day = task.day;

    if (task.day <= currentDay) {
      item.dataset.status = "introduced";
      currentTask = item;
    } else {
      item.dataset.status = "upcoming";
    }

    item.innerHTML = `
      <span class="task-marker">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <article class="task-card">
        <div class="task-meta">
          <span class="task-day">
            DAY ${String(task.day).padStart(2, "0")}
          </span>
          <span class="task-level">${escapeHTML(task.difficulty.replaceAll("&rarr;", "→"))}</span>
        </div>

        <h3>${escapeHTML(task.title)}</h3>
        <p>${escapeHTML(task.description)}</p>

        <details>
          <summary>View task details</summary>
          <p>${escapeHTML(task.details)}</p>
        </details>
      </article>
    `;

    timeline.appendChild(item);
  });

  // highlight the current taskk
  if (currentTask && currentDay >= 1 && currentDay <= 30) {
    currentTask.classList.add("current-task");
  }

  analyticsBtn.classList.toggle("active", track === "analytics");
  webBtn.classList.toggle("active", track === "web");

  filterTasks();
}

// filter by track
analyticsBtn.addEventListener("click", () => {
  displayTasks("analytics");
});

webBtn.addEventListener("click", () => {
  displayTasks("web");
});

// filter buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterTasks();
  });
});

async function loadRoadmap() {
  timeline.textContent = "Loading tasks...";
  try {
    const response = await fetch("/api/content/roadmap");
    if (!response.ok) throw new Error("Unable to load tasks");
    roadmap = await response.json();
    displayTasks(activeTrack);
  } catch (error) {
    timeline.textContent = "Unable to load tasks. Please try again.";
  }
}

loadRoadmap();
