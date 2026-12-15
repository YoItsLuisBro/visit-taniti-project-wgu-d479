/* =========================================
   VISIT TANITI
   Reusable Booking Inquiry System
   Supports Activities and Lodging
   ========================================= */

"use strict";

/* 1. BOOKING CONFIGURATION */

const bookingConfigurations = {
  Activity: {
    title: "Activity Booking Inquiry",

    selectionLabel: "Selected experience",
    summaryLabel: "Experience",

    startLabel: "Preferred date",
    endLabel: "",
    durationLabel: "",
    durationUnit: "",

    guestsLabel: "Number of participants",
    summaryGuestsLabel: "Participants",

    description: "Select your preferred date and the number of participants.",

    requiresEndDate: false,
    maxGuests: 20,
  },

  Lodging: {
    title: "Accommodation Booking Inquiry",

    selectionLabel: "Selected accommodation",
    summaryLabel: "Accommodation",

    startLabel: "Check-in date",
    endLabel: "Check-out date",
    durationLabel: "Length of stay",
    durationUnit: "night",

    guestsLabel: "Number of guests",
    summaryGuestsLabel: "Guests",

    description:
      "Select your check-in date, check-out date, and number of guests.",

    requiresEndDate: true,
    maxGuests: 10,
  },

  Rental: {
    title: "Rental Car Booking Inquiry",

    selectionLabel: "Selected vehicle",
    summaryLabel: "Vehicle",

    startLabel: "Pick-up date",
    endLabel: "Return date",
    durationLabel: "Rental duration",
    durationUnit: "day",

    guestsLabel: "Number of travelers",
    summaryGuestsLabel: "Travelers",

    description:
      "Select your preferred pick-up date, return date, and number of travelers.",

    requiresEndDate: true,
    maxGuests: 8,
  },
};

/* 2. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeBooking);

function initializeBooking() {
  renderBookingDialog();
  registerBookingEvents();

  console.log("Booking system initialized.");
}

/* 3. RENDER REUSABLE DIALOG */

function renderBookingDialog() {
  const dialogMarkup = `

        <dialog class="booking-dialog"
                id="booking-dialog"
                aria-labelledby="booking-title"
                aria-describedby="booking-description">

            <div class="booking-inner">

                <button type="button"
                        class="booking-close"
                        data-close-booking
                        aria-label="Close booking inquiry">

                    &times;

                </button>


                <!-- BOOKING FORM -->

                <div id="booking-form-panel">

                    <span class="eyebrow">
                        PLAN YOUR VISIT
                    </span>

                    <h2 id="booking-title">
                        Booking Inquiry
                    </h2>

                    <p class="booking-description"
                       id="booking-description">
                    </p>

                    <div class="booking-selected">

                        <span id="booking-selection-label">
                            Selected experience
                        </span>

                        <strong id="booking-experience">
                            Experience
                        </strong>

                    </div>

                    <form id="booking-form">

                        <!-- START DATE -->

                        <div class="form-group">

                            <label for="booking-date"
                                   id="booking-date-label">

                                Preferred date

                            </label>

                            <input type="date"
                                   id="booking-date"
                                   name="date"
                                   required>

                        </div>


                        <!-- CONDITIONAL CHECK-OUT DATE -->

                        <div class="form-group"
                             id="booking-end-group"
                             hidden>

                            <label for="booking-end-date"
                                   id="booking-end-date-label">

                                    Check-out date

                            </label>

                            <input type="date"
                                   id="booking-end-date"
                                   name="endDate"
                                   disabled>

                        </div>


                        <!-- GUESTS -->

                        <div class="form-group">

                            <label for="booking-guests"
                                   id="booking-guests-label">

                                Number of participants

                            </label>

                            <input type="number"
                                   id="booking-guests"
                                   name="guests"
                                   min="1"
                                   max="20"
                                   step="1"
                                   value="2"
                                   required>

                        </div>


                        <!-- LODGING DURATION -->

                        <p class="booking-duration"
                           id="booking-duration"
                           role="status"
                           hidden>
                        </p>


                        <!-- DISCLAIMER -->

                        <p class="booking-disclaimer">

                            This is a demonstration only.
                            No actual reservation, payment,
                            or request to a provider will be made.

                        </p>


                        <!-- FORM ACTIONS -->

                        <div class="booking-actions">

                            <button type="submit"
                                    class="btn btn-primary">

                                Review Inquiry

                            </button>

                            <button type="button"
                                    class="btn btn-secondary"
                                    data-close-booking>

                                Cancel

                            </button>

                        </div>

                    </form>

                </div>


                <!-- CONFIRMATION PANEL -->

                <div id="booking-confirmation" hidden>

                    <div class="confirmation-symbol"
                         aria-hidden="true">

                        &#10003;

                    </div>

                    <span class="eyebrow">
                        DEMONSTRATION COMPLETE
                    </span>

                    <h2 id="confirmation-title"
                        tabindex="-1">

                        Inquiry Reviewed

                    </h2>

                    <p id="confirmation-description">
                        Review your booking preferences below.
                        You can edit your information or select
                        Done to finish the demonstration.
                    </p>

                    <dl class="booking-summary">

                        <div>

                            <dt id="summary-experience-label">
                                Experience
                            </dt>

                            <dd id="summary-experience"></dd>

                        </div>

                        <div>

                            <dt id="summary-date-label">
                                Preferred date
                            </dt>

                            <dd id="summary-date"></dd>

                        </div>

                        <div id="summary-end-group" hidden>

                            <dt id="summary-end-date-label">
                              Check-out date
                            </dt>

                            <dd id="summary-end-date"></dd>

                        </div>

                        <div id="summary-duration-group" hidden>

                            <dt id="summary-duration-label">
                              Length of stay
                            </dt>

                            <dd id="summary-duration"></dd>

                        </div>

                        <div>

                            <dt id="summary-guests-label">
                                Participants
                            </dt>

                            <dd id="summary-guests"></dd>

                        </div>

                    </dl>

                    <p class="booking-disclaimer">

                        No actual reservation has been made.
                        No information has been submitted
                        to a tourism provider.

                    </p>

                    
                  <div class="booking-actions">

                      <button type="button"
                              class="btn btn-secondary"
                              id="edit-booking">

                          Edit Inquiry

                      </button>

                      <button type="button"
                              class="btn btn-primary"
                              data-close-booking>

                          Done

                      </button>

                  </div>


                </div>

            </div>

        </dialog>

    `;

  document.body.insertAdjacentHTML("beforeend", dialogMarkup);
}

/* 4. DATE UTILITIES */

function toLocalDateString(date) {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getLocalBookingDate() {
  return toLocalDateString(new Date());
}

function addBookingDays(dateValue, days) {
  const [year, month, day] = dateValue.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  date.setDate(date.getDate() + days);

  return toLocalDateString(date);
}

function calculateBookingDuration(startDate, endDate) {
  const start = Date.parse(`${startDate}T00:00:00Z`);

  const end = Date.parse(`${endDate}T00:00:00Z`);

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  return Math.round((end - start) / millisecondsPerDay);
}

function formatBookingDuration(duration, unit) {
  const label = duration === 1 ? unit : `${unit}s`;

  return `${duration} ${label}`;
}

function formatBookingDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/* 5. REGISTER BOOKING EVENTS */

function registerBookingEvents() {
  const dialog = document.getElementById("booking-dialog");

  const form = document.getElementById("booking-form");

  const formPanel = document.getElementById("booking-form-panel");

  const confirmationPanel = document.getElementById("booking-confirmation");

  const dateInput = document.getElementById("booking-date");

  const endDateInput = document.getElementById("booking-end-date");

  const endDateGroup = document.getElementById("booking-end-group");

  const guestsInput = document.getElementById("booking-guests");

  const durationElement = document.getElementById("booking-duration");

  let activeExperience = "";
  let activeTrigger = null;

  let activeConfiguration = bookingConfigurations.Activity;

  /* UPDATE LODGING DATE VALIDATION */

  function updateEndDateRules() {
    endDateInput.setCustomValidity("");

    durationElement.hidden = true;
    durationElement.textContent = "";

    if (!activeConfiguration.requiresEndDate) {
      return;
    }

    if (!dateInput.value) {
      endDateInput.min = addBookingDays(getLocalBookingDate(), 1);

      return;
    }

    endDateInput.min = addBookingDays(dateInput.value, 1);

    if (!endDateInput.value) {
      return;
    }

    if (endDateInput.value <= dateInput.value) {
      const startLabel = activeConfiguration.startLabel;

      const endLabel = activeConfiguration.endLabel;

      endDateInput.setCustomValidity(
        `${endLabel} must be after ` + `${startLabel.toLowerCase()}.`,
      );

      return;
    }

    const duration = calculateBookingDuration(
      dateInput.value,
      endDateInput.value,
    );

    const formattedDuration = formatBookingDuration(
      duration,
      activeConfiguration.durationUnit,
    );

    durationElement.textContent = `${formattedDuration} selected`;

    durationElement.hidden = false;
  }

  /* OPEN BOOKING DIALOG */

  document.addEventListener("click", function (event) {
    const bookingButton = event.target.closest("[data-booking]");

    if (!bookingButton || dialog.open) {
      return;
    }

    activeTrigger = bookingButton;

    activeExperience = bookingButton.dataset.booking;

    const bookingType = bookingButton.dataset.bookingType || "Activity";

    activeConfiguration =
      bookingConfigurations[bookingType] || bookingConfigurations.Activity;

    /* RESET THE FORM */

    form.reset();

    dateInput.min = getLocalBookingDate();

    dateInput.value = "";
    endDateInput.value = "";

    endDateInput.setCustomValidity("");

    guestsInput.value = "2";

    guestsInput.max = String(activeConfiguration.maxGuests);

    /* UPDATE TEXT AND LABELS */

    document.getElementById("booking-title").textContent =
      activeConfiguration.title;

    document.getElementById("booking-description").textContent =
      activeConfiguration.description;

    document.getElementById("booking-selection-label").textContent =
      activeConfiguration.selectionLabel;

    document.getElementById("booking-experience").textContent =
      activeExperience;

    document.getElementById("booking-date-label").textContent =
      activeConfiguration.startLabel;

    document.getElementById("booking-end-date-label").textContent =
      activeConfiguration.endLabel;

    document.getElementById("summary-end-date-label").textContent =
      activeConfiguration.endLabel;

    document.getElementById("summary-duration-label").textContent =
      activeConfiguration.durationLabel;

    document.getElementById("booking-guests-label").textContent =
      activeConfiguration.guestsLabel;

    /* CONFIGURE CONDITIONAL DATE FIELD */

    const requiresEndDate = activeConfiguration.requiresEndDate;

    endDateGroup.hidden = !requiresEndDate;

    endDateInput.disabled = !requiresEndDate;

    endDateInput.required = requiresEndDate;

    document.getElementById("summary-end-group").hidden = !requiresEndDate;

    document.getElementById("summary-duration-group").hidden = !requiresEndDate;

    updateEndDateRules();

    /* RESET DIALOG PANELS */

    formPanel.hidden = false;

    confirmationPanel.hidden = true;

    dialog.setAttribute("aria-labelledby", "booking-title");

    dialog.setAttribute("aria-describedby", "booking-description");

    dialog.showModal();

    document.body.classList.add("booking-open");

    dateInput.focus();
  });

  /* DATE INPUT EVENTS */

  dateInput.addEventListener("input", updateEndDateRules);

  endDateInput.addEventListener("input", updateEndDateRules);

  /* EDIT EXISTING BOOKING INQUIRY */

  const editBookingButton = document.getElementById("edit-booking");

  editBookingButton.addEventListener("click", function () {
    confirmationPanel.hidden = true;

    formPanel.hidden = false;

    dialog.setAttribute("aria-labelledby", "booking-title");

    updateEndDateRules();

    dateInput.focus();
  });

  /* CLOSE BUTTONS */

  dialog.addEventListener("click", function (event) {
    if (event.target.closest("[data-close-booking]")) {
      dialog.close();
    }
  });

  /* RESTORE FOCUS AFTER CLOSING */

  dialog.addEventListener("close", function () {
    document.body.classList.remove("booking-open");

    if (activeTrigger && activeTrigger.isConnected) {
      activeTrigger.focus();
    }
  });

  /* REVIEW AND VALIDATE INQUIRY */

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    dateInput.min = getLocalBookingDate();

    updateEndDateRules();

    if (!form.reportValidity()) {
      return;
    }

    /* UPDATE SUMMARY LABELS */

    document.getElementById("summary-experience-label").textContent =
      activeConfiguration.summaryLabel;

    document.getElementById("summary-date-label").textContent =
      activeConfiguration.startLabel;

    document.getElementById("summary-guests-label").textContent =
      activeConfiguration.summaryGuestsLabel;

    /* UPDATE SUMMARY VALUES */

    document.getElementById("summary-experience").textContent =
      activeExperience;

    document.getElementById("summary-date").textContent = formatBookingDate(
      dateInput.value,
    );

    document.getElementById("summary-guests").textContent = guestsInput.value;

    /* DATE RANGE SUMMARY */

    if (activeConfiguration.requiresEndDate) {
      const duration = calculateBookingDuration(
        dateInput.value,
        endDateInput.value,
      );

      document.getElementById("summary-end-date").textContent =
        formatBookingDate(endDateInput.value);

      document.getElementById("summary-duration").textContent =
        formatBookingDuration(duration, activeConfiguration.durationUnit);
    }

    /* DISPLAY CONFIRMATION */

    formPanel.hidden = true;

    confirmationPanel.hidden = false;

    dialog.setAttribute("aria-labelledby", "confirmation-title");

    dialog.setAttribute("aria-describedby", "confirmation-description");

    document.getElementById("confirmation-title").focus();
  });
}
