/* =========================================
   VISIT TANITI
   Travel Planning Functionality
   ========================================= */

"use strict";

/* 1. STORAGE CONFIGURATION */

const checklistStorageKey = "visitTaniti.travelChecklist.v1";

/* 2. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializePlanning);

function initializePlanning() {
  initializeFAQSearch();
  initializeTravelChecklist();

  console.log("Travel planning initialized.");
}

/* 3. SEARCHABLE FAQ DIRECTORY */

function initializeFAQSearch() {
  const searchPanel = document.getElementById("faq-search-panel");

  const searchInput = document.getElementById("faq-search");

  const clearButton = document.getElementById("clear-faq-search");

  const resetButton = document.getElementById("reset-faq-search");

  const resultCounter = document.getElementById("faq-results");

  const emptyState = document.getElementById("faq-empty");

  const questions = Array.from(document.querySelectorAll(".travel-question"));

  if (
    !searchPanel ||
    !searchInput ||
    !clearButton ||
    !resetButton ||
    !resultCounter ||
    !emptyState ||
    !questions.length
  ) {
    return;
  }

  /* NORMALIZE SEARCH TEXT */

  function normalizeText(value) {
    return value.toLowerCase().trim();
  }

  /* APPLY SEARCH */

  function filterQuestions() {
    const query = normalizeText(searchInput.value);

    const searchTerms = query.split(/\s+/).filter(Boolean);

    let visibleCount = 0;

    questions.forEach(function (question) {
      const searchableText = normalizeText(
        question.textContent + " " + (question.dataset.keywords || ""),
      );

      const isMatch = searchTerms.every(function (term) {
        return searchableText.includes(term);
      });

      question.hidden = !isMatch;

      if (isMatch) {
        visibleCount++;
      }
    });

    resultCounter.textContent =
      `Showing ${visibleCount} of ` + `${questions.length} questions`;

    emptyState.hidden = visibleCount !== 0;

    clearButton.disabled = query.length === 0;
  }

  /* RESET SEARCH */

  function resetSearch() {
    searchInput.value = "";

    filterQuestions();

    searchInput.focus();
  }

  /* REGISTER SEARCH EVENTS */

  searchInput.addEventListener("input", filterQuestions);

  clearButton.addEventListener("click", resetSearch);

  resetButton.addEventListener("click", resetSearch);

  /* SHOW SEARCH AFTER INITIALIZATION */

  searchPanel.hidden = false;

  filterQuestions();
}

/* 4. READ SAVED CHECKLIST */

function readSavedChecklist() {
  try {
    const savedData = localStorage.getItem(checklistStorageKey);

    if (!savedData) {
      return {};
    }

    const parsedData = JSON.parse(savedData);

    if (
      !parsedData ||
      typeof parsedData !== "object" ||
      Array.isArray(parsedData)
    ) {
      return {};
    }

    return parsedData;
  } catch (error) {
    console.warn("Checklist storage is unavailable.", error);

    return {};
  }
}

/* 5. SAVE CHECKLIST */

function saveTravelChecklist(state) {
  try {
    localStorage.setItem(checklistStorageKey, JSON.stringify(state));
  } catch (error) {
    console.warn("Checklist could not be saved.", error);
  }
}

/* 6. INITIALIZE CHECKLIST */

function initializeTravelChecklist() {
  const checkboxes = Array.from(document.querySelectorAll("[data-checklist]"));

  const progressBar = document.getElementById("checklist-progress");

  const countElement = document.getElementById("checklist-count");

  const resetButton = document.getElementById("reset-checklist");

  if (!checkboxes.length || !progressBar || !countElement || !resetButton) {
    return;
  }

  const savedState = readSavedChecklist();

  /* RESTORE SAVED VALUES */

  checkboxes.forEach(function (checkbox) {
    const key = checkbox.dataset.checklist;

    checkbox.checked = savedState[key] === true;
  });

  /* UPDATE PROGRESS */

  function updateChecklist() {
    const currentState = {};

    let completedCount = 0;

    checkboxes.forEach(function (checkbox) {
      const key = checkbox.dataset.checklist;

      currentState[key] = checkbox.checked;

      if (checkbox.checked) {
        completedCount++;
      }

      const label = checkbox.closest(".travel-checklist-item");

      if (label) {
        label.classList.toggle("is-complete", checkbox.checked);
      }
    });

    progressBar.max = checkboxes.length;
    progressBar.value = completedCount;

    countElement.textContent =
      `${completedCount} of ` + `${checkboxes.length} tasks completed`;

    resetButton.disabled = completedCount === 0;

    saveTravelChecklist(currentState);
  }

  /* REGISTER CHECKBOX EVENTS */

  checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateChecklist);
  });

  /* RESET CHECKLIST */

  resetButton.addEventListener("click", function () {
    checkboxes.forEach(function (checkbox) {
      checkbox.checked = false;
    });

    updateChecklist();

    checkboxes[0].focus();
  });

  /* DISPLAY INITIAL PROGRESS */

  updateChecklist();
}
