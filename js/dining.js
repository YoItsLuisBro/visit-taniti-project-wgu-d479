/* =========================================
   VISIT TANITI
   Dining Directory
   ========================================= */

"use strict";

/* 1. RESTAURANT CATEGORY DATA */

const diningCategories = [
  {
    id: "local-cuisine",
    category: "local",
    title: "Local Cuisine",
    count: 5,
    image: "local-cuisine.jpeg",

    alt: "Illustrative meal of fish and rice",

    description:
      "Experience Taniti's local cuisine at five restaurants that primarily serve local fish and rice.",

    details:
      "Local cuisine provides an opportunity to experience the island's culinary traditions. Confirm individual menus, prices, and opening hours locally.",
  },

  {
    id: "american-cuisine",
    category: "american",
    title: "American-Style Cuisine",
    count: 3,
    image: "american-cuisine.jpeg",

    alt: "Illustrative American-style restaurant meal",

    description:
      "Enjoy familiar dining options at three restaurants serving American-style meals.",

    details:
      "American-style restaurants provide an alternative to local cuisine. Specific dishes, dietary options, and restaurant hours should be confirmed locally.",
  },

  {
    id: "asian-cuisine",
    category: "asian",
    title: "Pan-Asian Cuisine",
    count: 2,
    image: "asian-cuisine.jpeg",

    alt: "Illustrative Asian-inspired restaurant dishes",

    description:
      "Discover international flavors at two restaurants serving Pan-Asian cuisine.",

    details:
      "Pan-Asian restaurants offer additional dining choices for visitors. Confirm specific menus, ingredients, and opening hours with individual establishments.",
  },
];

/* 2. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeDining);

function initializeDining() {
  const grid = document.getElementById("dining-grid");

  if (!grid) {
    return;
  }

  renderDiningCategories();
  initializeDiningFilters();
  initializeDiningAnchors();

  console.log("Dining directory initialized.");
}

/* 3. CREATE DINING CARD */

function createDiningCard(cuisine) {
  return `

        <article class="content-card dining-card"
                 id="${cuisine.id}"
                 data-category="${cuisine.category}"
                 data-count="${cuisine.count}">

            <img src="assets/images/${cuisine.image}"
                 alt="${cuisine.alt}"
                 class="card-image"
                 loading="lazy">

            <div class="card-body">

                <span class="dining-restaurant-count">

                    ${cuisine.count} Restaurants

                </span>

                <h3>${cuisine.title}</h3>

                <p class="dining-description">

                    ${cuisine.description}

                </p>

                <details class="activity-details">

                    <summary>

                        View Cuisine Details

                    </summary>

                    <p>${cuisine.details}</p>

                </details>

            </div>

        </article>

    `;
}

/* 4. RENDER RESTAURANT CATEGORIES */

function renderDiningCategories() {
  const grid = document.getElementById("dining-grid");

  grid.innerHTML = diningCategories.map(createDiningCard).join("");

  applyDiningFilter("all");
}

/* 5. CALCULATE TOTAL RESTAURANTS */

function getTotalRestaurants() {
  return diningCategories.reduce(function (total, cuisine) {
    return total + cuisine.count;
  }, 0);
}

/* 6. FILTER CUISINE CATEGORIES */

function applyDiningFilter(category) {
  const cards = document.querySelectorAll(".dining-card");

  const filterButtons = document.querySelectorAll("[data-dining-filter]");

  const countElement = document.getElementById("dining-count");

  let visibleCategories = 0;

  let visibleRestaurants = 0;

  /* UPDATE CARD VISIBILITY */

  cards.forEach(function (card) {
    const matchesCategory =
      category === "all" || card.dataset.category === category;

    card.hidden = !matchesCategory;

    if (matchesCategory) {
      visibleCategories++;

      visibleRestaurants += Number(card.dataset.count);
    }
  });

  /* UPDATE ACTIVE FILTER */

  filterButtons.forEach(function (button) {
    const isActive = button.dataset.diningFilter === category;

    button.setAttribute("aria-pressed", String(isActive));
  });

  /* UPDATE RESULTS COUNTER */

  if (countElement) {
    const categoryLabel =
      visibleCategories === 1 ? "cuisine category" : "cuisine categories";

    countElement.textContent =
      `Showing ${visibleRestaurants} of ` +
      `${getTotalRestaurants()} restaurants ` +
      `across ${visibleCategories} ${categoryLabel}`;
  }
}

/* 7. REGISTER FILTER EVENTS */

function initializeDiningFilters() {
  const filterButtons = document.querySelectorAll("[data-dining-filter]");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const currentHash = window.location.hash.slice(1);

      const isCuisineAnchor = diningCategories.some(function (cuisine) {
        return cuisine.id === currentHash;
      });

      if (isCuisineAnchor) {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search + "#restaurants",
        );
      }

      applyDiningFilter(button.dataset.diningFilter);
    });
  });
}

/* 8. DIRECT CUISINE ANCHOR NAVIGATION */

function initializeDiningAnchors() {
  function revealCuisineFromHash() {
    const cuisineId = window.location.hash.slice(1);

    const cuisine = diningCategories.find(function (item) {
      return item.id === cuisineId;
    });

    if (!cuisine) {
      return;
    }

    applyDiningFilter(cuisine.category);

    const target = document.getElementById(cuisine.id);

    if (target) {
      requestAnimationFrame(function () {
        target.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
      });
    }
  }

  revealCuisineFromHash();

  window.addEventListener("hashchange", revealCuisineFromHash);
}
