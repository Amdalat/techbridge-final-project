// challenges



const challengeGrid = document.getElementById("challenge-grid");
const trackFilter = document.getElementById("track-filter");
const difficultyFilter = document.getElementById("difficulty-filter");
const challengeCount = document.getElementById("challenge-count");
const noChallenges = document.getElementById("no-challenges");

const modal = document.getElementById("challenge-modal");
const closeModal = document.getElementById("close-modal");

const challengeSearch = document.getElementById("challenge-search");

// generate challenge cards
function displayChallenges(challengeList) {
  challengeGrid.innerHTML = "";
  challengeList.forEach(function(challenge) {
    const card = document.createElement("article");
    card.classList.add("challenge-card");
    card.innerHTML = `
      <div class="challenge-meta">
      <span class="challenge-tag">${challenge.track}</span>
      <span class="challenge-tag">${challenge.difficulty}</span>
      </div>

      <h3>${challenge.title}</h3>
      <p>${challenge.description}</p>
      <p class="challenge-outcome"> <strong>Expected outcome:</strong> ${challenge.outcome}</p>

      <button type="button" class="button button-navy view-challenge" data-id="${challenge.id}">View Challenge</button>
    `;

    challengeGrid.appendChild(card);
  });

  challengeCount.textContent = `${challengeList.length} challenge(s) found`;
  noChallenges.hidden = challengeList.length !== 0;
}


// filtering
function filterChallenges() {
    const selectedTrack = trackFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    const search = challengeSearch.value.toLowerCase().trim();

    const filteredChallenges = challenges.filter(function(challenge) {
        const matchesTrack = selectedTrack === "all" || challenge.track === selectedTrack;

        const matchesDifficulty = selectedDifficulty === "all" || challenge.difficulty === selectedDifficulty;

        const matchesSearch = challenge.title.toLowerCase().includes(search) || challenge.description.toLowerCase().includes(search) || challenge.skills.toLowerCase().includes(search);

        return matchesTrack && matchesDifficulty && matchesSearch;
    });

    displayChallenges(filteredChallenges);
}


// generate modal detailss
function showChallengeDetails(challengeId) {

  const selectedChallenge = challenges.find(function(challenge) {
    return challenge.id === challengeId;
  });

  if (!selectedChallenge) {
    return;
  }

  document.getElementById("modal-track").textContent = `${selectedChallenge.track} | ${selectedChallenge.difficulty}`;
  document.getElementById("modal-title").textContent = selectedChallenge.title;
  document.getElementById("modal-description").textContent = selectedChallenge.description;
  document.getElementById("modal-objective").textContent = selectedChallenge.objective;
  document.getElementById("modal-skills").textContent = selectedChallenge.skills;
  document.getElementById("modal-outcome").textContent = selectedChallenge.outcome;
  document.getElementById("modal-deliverable").textContent = selectedChallenge.deliverable;
  modal.showModal();
}


// event listeners
trackFilter.addEventListener("change", filterChallenges);
difficultyFilter.addEventListener("change", filterChallenges);
challengeSearch.addEventListener("input", filterChallenges);


// challenge btns
challengeGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("view-challenge")) {
    const challengeId = Number(event.target.dataset.id);
    showChallengeDetails(challengeId);
  }
});

// close modal
closeModal.addEventListener("click", function() {
  modal.close();
});

modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    modal.close();
  }
});


// displayChallenges(challenges);
filterChallenges();