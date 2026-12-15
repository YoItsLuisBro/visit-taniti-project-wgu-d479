/* =========================================
   VISIT TANITI
   Ground Transportation Directory
   ========================================= */

"use strict";

/* 1. TRANSPORTATION DATA */

const transportationOptions = [
  {
    id: "public-buses",
    category: "transit",
    categoryLabel: "Public Transportation",
    title: "Public Buses",
    image: "bus.jpg",
    alt: "Illustrative passenger bus",

    highlight: "5 AM – 11 PM daily",

    description:
      "Public buses serve Taniti City every day from 5 a.m. to 11 p.m.",

    details:
      "Public buses provide transportation within Taniti City. Confirm specific routes, stops, and fares locally.",
  },

  {
    id: "private-buses",
    category: "transit",
    categoryLabel: "Public Transportation",
    title: "Private Buses",
    image: "bus.jpg",
    alt: "Illustrative bus for island transportation",

    highlight: "Outside Taniti City",

    description:
      "Private buses serve areas throughout the remainder of the island.",

    details:
      "Private buses are an option for traveling beyond Taniti City. Confirm routes, schedules, and fares with local operators.",
  },

  {
    id: "taxis",
    category: "transit",
    categoryLabel: "Local Transportation",
    title: "Taxis",
    image: null,
    icon: "taxi",

    highlight: "Available in Taniti City",

    description:
      "Taxis provide another transportation option for visitors within Taniti City.",

    details:
      "Confirm taxi availability, fares, and payment arrangements before traveling.",
  },

  {
    id: "bicycles",
    category: "active",
    categoryLabel: "Active Transportation",
    title: "Bicycle Rentals",
    image: "bicycle.jpg",
    alt: "Illustrative bicycle for exploring the island",

    highlight: "Helmets required by law",

    description:
      "Several vendors rent bicycles and helmets for visitors exploring Taniti.",

    details:
      "Bicycle helmets are legally required. Confirm rental arrangements, equipment condition, and suitable cycling routes before departure.",
  },

  {
    id: "walking",
    category: "active",
    categoryLabel: "Active Transportation",
    title: "Walking",
    image: null,
    icon: "walking",

    highlight: "Taniti City & Merriton Landing",

    description:
      "Taniti City is fairly flat and very walkable. The area surrounding Merriton Landing is also easy to explore on foot.",

    details:
      "Walking is a practical way to explore these areas. Plan your route, check local conditions, and allow sufficient travel time.",
  },
];

/* 2. TRANSPORTATION ICONS */

const transportationIcons = {
  taxi: `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <path d="m5 11 2-6h10l2 6"/>

            <rect x="3" y="11"
                  width="18" height="7" rx="2"/>

            <path d="M5 18v2M19 18v2"/>
            <path d="M7 14h1M16 14h1"/>
            <path d="M10 5V2h4v3"/>

        </svg>
    `,

  walking: `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <circle cx="13" cy="4" r="2"/>

            <path d="m7 21 3-7"/>
            <path d="m16 21-3-5-3-3 2-5"/>
            <path d="m6 12 4-4 3 1 3 4 3 1"/>

        </svg>
    `,
};

/* 3. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeTransportation);

function initializeTransportation() {
  const grid = document.getElementById("transport-grid");

  if (!grid) {
    return;
  }

  renderTransportationOptions();
  initializeTransportationFilters();
  initializeTransportationAnchors();

  console.log("Transportation directory initialized.");
}

/* 4. GENERATE TRANSPORTATION MEDIA */

function createTransportationMedia(option) {
  if (option.image) {
    return `
            <img src="assets/images/${option.image}"
                 alt="${option.alt}"
                 class="card-image"
                 loading="lazy">
        `;
  }

  return `
        <div class="transport-card-illustration"
             aria-hidden="true">

            ${transportationIcons[option.icon] || ""}

        </div>
    `;
}

/* 5. GENERATE TRANSPORTATION CARD */

function createTransportationCard(option) {
  return `

        <article class="content-card transport-card"
                 id="${option.id}"
                 data-category="${option.category}">

            ${createTransportationMedia(option)}

            <div class="card-body">

                <span class="activity-category">

                    ${option.categoryLabel}

                </span>

                <h3>${option.title}</h3>

                <span class="transport-highlight">

                    ${option.highlight}

                </span>

                <p class="transport-description">

                    ${option.description}

                </p>

                <details class="activity-details">

                    <summary>

                        View Transportation Details

                    </summary>

                    <p>${option.details}</p>

                </details>

            </div>

        </article>

    `;
}

/* 6. RENDER TRANSPORTATION DIRECTORY */

function renderTransportationOptions() {
  const grid = document.getElementById("transport-grid");

  grid.innerHTML = transportationOptions.map(createTransportationCard).join("");

  applyTransportationFilter("all");
}

/* 7. FILTER TRANSPORTATION OPTIONS */

function applyTransportationFilter(category) {
  const cards = document.querySelectorAll(".transport-card");

  const filterButtons = document.querySelectorAll("[data-transport-filter]");

  const countElement = document.getElementById("transport-count");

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
    const isActive = button.dataset.transportFilter === category;

    button.setAttribute("aria-pressed", String(isActive));
  });

  if (countElement) {
    countElement.textContent =
      `Showing ${visibleCount} of ` +
      `${transportationOptions.length} ` +
      `ground transportation options`;
  }
}

/* 8. REGISTER FILTER EVENTS */

function initializeTransportationFilters() {
  const filterButtons = document.querySelectorAll("[data-transport-filter]");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const currentHash = window.location.hash.slice(1);

      const isTransportationAnchor = transportationOptions.some(
        function (option) {
          return option.id === currentHash;
        },
      );

      if (isTransportationAnchor) {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search + "#getting-around",
        );
      }

      applyTransportationFilter(button.dataset.transportFilter);
    });
  });
}

/* 9. DIRECT TRANSPORTATION ANCHORS */

function initializeTransportationAnchors() {
  function revealTransportationFromHash() {
    const optionId = window.location.hash.slice(1);

    const option = transportationOptions.find(function (item) {
      return item.id === optionId;
    });

    if (!option) {
      return;
    }

    applyTransportationFilter(option.category);

    const target = document.getElementById(option.id);

    if (target) {
      requestAnimationFrame(function () {
        target.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
      });
    }
  }

  revealTransportationFromHash();

  window.addEventListener("hashchange", revealTransportationFromHash);

  /* Restore filtered cards before following shortcuts */

  document.querySelectorAll(".transport-shortcuts a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (link.hash === "#getting-around") {
        applyTransportationFilter("all");
      }

      if (link.hash === "#public-buses") {
        applyTransportationFilter("transit");

        if (link.hash === window.location.hash) {
          revealTransportationFromHash();
        }
      }
    });
  });
}
