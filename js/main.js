/* =========================================
   VISIT TANITI
   Global Website Functionality
   ========================================= */

"use strict";

/* 1. APPLICATION INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
  updateCopyrightYear();
  initializeFoundationTest();

  console.log("Visit Taniti initialized successfully.");
}

/* 2. DYNAMIC COPYRIGHT YEAR */

function updateCopyrightYear() {
  const yearElement = document.getElementById("current-year");

  if (!yearElement) {
    return;
  }

  yearElement.textContent = new Date().getFullYear();
}

/* 3. TEMPORARY FOUNDATION TEST */

function initializeFoundationTest() {
  const testButton = document.getElementById("foundation-test");
  const testMessage = document.getElementById("test-message");

  if (!testButton || !testMessage) {
    return;
  }

  testButton.addEventListener("click", function () {
    testMessage.textContent = "Visit Taniti is ready for development!";

    console.log("Foundation interaction successful.");
  });
}
