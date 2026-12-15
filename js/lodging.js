/* =========================================
   VISIT TANITI
   Accommodation Directory
   ========================================= */

"use strict";

/* 1. ACCOMMODATION DATA */

const accommodations = [
  {
    id: "four-star-resort",
    category: "hotels",
    categoryLabel: "Hotels & Resorts",
    title: "Four-Star Resort",
    image: "resort.jpeg",
    alt: "Illustrative tropical beachfront resort",
    traveler: "Comfort & Relaxation",

    description:
      "Taniti features a large four-star resort for visitors seeking a comfortable island vacation.",

    details:
      "The island description identifies one large four-star resort. Confirm room types, amenities, rates, and availability with the accommodation provider before making an actual reservation.",

    bookingLabel: "Book Resort Stay",
  },

  {
    id: "family-hotels",
    category: "hotels",
    categoryLabel: "Hotels & Resorts",
    title: "Family-Owned Hotels",
    image: "hotel.jpeg",
    alt: "Illustrative tropical boutique hotel",
    traveler: "Local Hospitality",

    description:
      "Discover Taniti's numerous small, family-owned hotels and experience local hospitality during your vacation.",

    details:
      "Family-owned hotels offer another accommodation option for visitors. Individual hotel locations, facilities, and booking policies should be confirmed directly with the provider.",

    bookingLabel: "Book Hotel Stay",
  },

  {
    id: "bed-and-breakfasts",
    category: "bnb",
    categoryLabel: "Bed & Breakfasts",
    title: "Bed & Breakfasts",
    image: "bed-and-breakfast.jpeg",
    alt: "Illustrative tropical guesthouse",
    traveler: "Personal Experience",

    description:
      "Explore Taniti's growing selection of bed and breakfasts for a smaller, more personal accommodation experience.",

    details:
      "Taniti has a growing number of bed and breakfasts. Confirm individual property services, meal arrangements, check-in policies, and availability before traveling.",

    bookingLabel: "Book B&B Stay",
  },

  {
    id: "hostel",
    category: "budget",
    categoryLabel: "Budget Accommodation",
    title: "Budget-Friendly Hostel",
    image: "hostel.jpeg",
    alt: "Illustrative hostel accommodation with bunk beds",
    traveler: "Budget Travel",

    description:
      "Taniti offers an inexpensive hostel for travelers looking to keep accommodation expenses low.",

    details:
      "The island description identifies a budget-friendly hostel. Room arrangements, facilities, rates, and reservation requirements must be confirmed with the provider.",

    bookingLabel: "Book Hostel Stay",
  },
];

/* 2. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeLodging);

function initializeLodging() {
  const grid = document.getElementById("lodging-grid");

  if (!grid) {
    return;
  }

  renderAccommodations();
  initializeLodgingFilters();
  initializeLodgingAnchors();

  console.log("Accommodation directory initialized.");
}

/* 3. CREATE ACCOMMODATION CARD */

function createLodgingCard(accommodation) {
  return `

        <article class="content-card lodging-card"
                 id="${accommodation.id}"
                 data-category="${accommodation.category}">

            <img src="assets/images/${accommodation.image}"
                 alt="${accommodation.alt}"
                 class="card-image"
                 loading="lazy">

            <div class="card-body">

                <span class="activity-category">
                    ${accommodation.categoryLabel}
                </span>

                <h3>${accommodation.title}</h3>

                <span class="lodging-traveler">
                    ${accommodation.traveler}
                </span>

                <p class="lodging-description">
                    ${accommodation.description}
                </p>

                <details class="activity-details">

                    <summary>
                        View Accommodation Details
                    </summary>

                    <p>${accommodation.details}</p>

                </details>

                <div class="lodging-regulation">

                    <span aria-hidden="true">
                        &#10003;
                    </span>

                    Government-regulated lodging

                </div>

                <button type="button"
                        class="btn btn-primary lodging-booking-btn"
                        data-booking="${accommodation.title}"
                        data-booking-type="Lodging">

                    ${accommodation.bookingLabel}

                </button>

            </div>

        </article>

    `;
}

/* 4. RENDER ACCOMMODATIONS */

function renderAccommodations() {
  const grid = document.getElementById("lodging-grid");

  grid.innerHTML = accommodations.map(createLodgingCard).join("");

  applyLodgingFilter("all");
}

/* 5. FILTER ACCOMMODATIONS */

function applyLodgingFilter(category) {
  const cards = document.querySelectorAll(".lodging-card");

  const filterButtons = document.querySelectorAll("[data-lodging-filter]");

  const countElement = document.getElementById("lodging-count");

  let visibleCount = 0;

  cards.forEach(function (card) {
    const matchesCategory =
      category === "all" || card.dataset.category === category;

    card.hidden = !matchesCategory;

    if (matchesCategory) {
      visibleCount++;
    }
  });

  filterButtons.forEach(function (button) {
    const isActive = button.dataset.lodgingFilter === category;

    button.setAttribute("aria-pressed", String(isActive));
  });

  if (countElement) {
    const noun =
      visibleCount === 1 ? "accommodation option" : "accommodation options";

    countElement.textContent = `Showing ${visibleCount} of ${accommodations.length} ${noun}`;
  }
}

/* 6. FILTER EVENTS */

function initializeLodgingFilters() {
  const filterButtons = document.querySelectorAll("[data-lodging-filter]");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const currentHash = window.location.hash.slice(1);

      const isAccommodationAnchor = accommodations.some(function (item) {
        return item.id === currentHash;
      });

      if (isAccommodationAnchor) {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search + "#accommodations",
        );
      }

      applyLodgingFilter(button.dataset.lodgingFilter);
    });
  });
}

/* 7. SUPPORT DIRECT ACCOMMODATION LINKS */

function initializeLodgingAnchors() {
  function revealAccommodationFromHash() {
    const accommodationId = window.location.hash.slice(1);

    const accommodation = accommodations.find(function (item) {
      return item.id === accommodationId;
    });

    if (!accommodation) {
      return;
    }

    applyLodgingFilter(accommodation.category);

    const target = document.getElementById(accommodation.id);

    if (target) {
      requestAnimationFrame(function () {
        target.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
      });
    }
  }

  revealAccommodationFromHash();

  window.addEventListener("hashchange", revealAccommodationFromHash);

  /* Handle repeated clicks on the same anchor */

  document.querySelectorAll(".lodging-text-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (link.hash === window.location.hash) {
        revealAccommodationFromHash();
      }
    });
  });
}
