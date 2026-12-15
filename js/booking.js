/* =========================================
   VISIT TANITI
   Reusable Booking Inquiry System
   ========================================= */

"use strict";

/* 1. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeBooking);

function initializeBooking() {
  renderBookingDialog();
  registerBookingEvents();

  console.log("Booking system initialized.");
}

/* 2. GENERATE BOOKING DIALOG */

function renderBookingDialog() {
  const dialogMarkup = `

        <dialog class="booking-dialog"
                id="booking-dialog"
                aria-labelledby="booking-title">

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
                        PLAN YOUR EXPERIENCE
                    </span>

                    <h2 id="booking-title">
                        Booking Inquiry
                    </h2>

                    <p class="booking-description">
                        Select your preferred date and
                        the number of participants.
                    </p>

                    <div class="booking-selected">

                        <span>Selected experience</span>

                        <strong id="booking-experience">
                            Experience
                        </strong>

                    </div>

                    <form id="booking-form">

                        <div class="form-group">

                            <label for="booking-date">
                                Preferred date
                            </label>

                            <input type="date"
                                   id="booking-date"
                                   name="date"
                                   required>

                        </div>

                        <div class="form-group">

                            <label for="booking-guests">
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

                        <p class="booking-disclaimer">
                            This is a demonstration only.
                            No actual reservation, payment,
                            or request to an operator will be made.
                        </p>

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

                    <p>
                        You have successfully completed
                        the demonstration booking process.
                    </p>

                    <dl class="booking-summary">

                        <div>
                            <dt>Experience</dt>
                            <dd id="summary-experience"></dd>
                        </div>

                        <div>
                            <dt>Preferred date</dt>
                            <dd id="summary-date"></dd>
                        </div>

                        <div>
                            <dt>Participants</dt>
                            <dd id="summary-guests"></dd>
                        </div>

                    </dl>

                    <p class="booking-disclaimer">
                        No actual reservation has been made.
                        No information has been submitted
                        to a tourism provider.
                    </p>

                    <button type="button"
                            class="btn btn-primary confirmation-button"
                            data-close-booking>

                        Done

                    </button>

                </div>

            </div>

        </dialog>

    `;

  document.body.insertAdjacentHTML("beforeend", dialogMarkup);
}

/* 3. GET LOCAL DATE */

function getLocalBookingDate() {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/* 4. REGISTER BOOKING EVENTS */

function registerBookingEvents() {
  const dialog = document.getElementById("booking-dialog");

  const form = document.getElementById("booking-form");

  const formPanel = document.getElementById("booking-form-panel");

  const confirmationPanel = document.getElementById("booking-confirmation");

  const selectedExperience = document.getElementById("booking-experience");

  const dateInput = document.getElementById("booking-date");

  const guestsInput = document.getElementById("booking-guests");

  let activeExperience = "";
  let activeTrigger = null;

  /* OPEN BOOKING */

  document.addEventListener("click", function (event) {
    const bookingButton = event.target.closest("[data-booking]");

    if (!bookingButton || dialog.open) {
      return;
    }

    activeTrigger = bookingButton;

    activeExperience = bookingButton.dataset.booking;

    const bookingType = bookingButton.dataset.bookingType || "Experience";

    form.reset();

    dateInput.min = getLocalBookingDate();

    dateInput.value = "";

    guestsInput.value = "2";

    selectedExperience.textContent = activeExperience;

    document.getElementById("booking-title").textContent =
      `${bookingType} Booking Inquiry`;

    formPanel.hidden = false;
    confirmationPanel.hidden = true;

    dialog.setAttribute("aria-labelledby", "booking-title");

    dialog.showModal();

    document.body.classList.add("booking-open");

    dateInput.focus();
  });

  /* CLOSE BUTTONS */

  dialog.addEventListener("click", function (event) {
    if (event.target.closest("[data-close-booking]")) {
      dialog.close();
    }
  });

  /* CLOSE CLEANUP AND FOCUS RESTORATION */

  dialog.addEventListener("close", function () {
    document.body.classList.remove("booking-open");

    if (activeTrigger && activeTrigger.isConnected) {
      activeTrigger.focus();
    }
  });

  /* REVIEW BOOKING INQUIRY */

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    dateInput.min = getLocalBookingDate();

    if (!form.reportValidity()) {
      return;
    }

    const selectedDate = dateInput.value;
    const guests = guestsInput.value;

    const formattedDate = formatBookingDate(selectedDate);

    document.getElementById("summary-experience").textContent =
      activeExperience;

    document.getElementById("summary-date").textContent = formattedDate;

    document.getElementById("summary-guests").textContent = guests;

    formPanel.hidden = true;
    confirmationPanel.hidden = false;

    dialog.setAttribute("aria-labelledby", "confirmation-title");

    document.getElementById("confirmation-title").focus();
  });
}

/* 5. FORMAT DATE */

function formatBookingDate(dateValue) {
  const parts = dateValue.split("-").map(Number);

  const date = new Date(parts[0], parts[1] - 1, parts[2]);

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
