/* =========================================
   VISIT TANITI
   Activity Directory
   ========================================= */

"use strict";

/* 1. ACTIVITY DATA */

const activities = [
  {
    id: "volcano",
    category: "nature",
    categoryLabel: "Nature & Adventure",
    title: "Volcano Excursion",
    image: "volcano.jpeg",
    alt: "Volcanic mountain surrounded by tropical greenery",
    location: "Mountainous Interior",
    description:
      "Discover Taniti's active volcano and explore the island's mountainous landscapes.",
    details:
      "The volcano is one of Taniti's popular sightseeing attractions. Confirm local access conditions and tour availability before visiting.",
    bookable: true,
    bookingLabel: "Book Volcano Visit",
  },

  {
    id: "rainforest",
    category: "nature",
    categoryLabel: "Nature & Adventure",
    title: "Rainforest Hiking",
    image: "rainforest.jpeg",
    alt: "Waterfall surrounded by lush tropical vegetation",
    location: "Tropical Rainforest",
    description:
      "Explore Taniti's lush rainforest and immerse yourself in its natural surroundings.",
    details:
      "Rainforest hikes are a popular way to explore the island. Wear suitable footwear and check local trail conditions before departure.",
    bookable: true,
    bookingLabel: "Book Rainforest Hike",
  },

  {
    id: "ziplining",
    category: "nature",
    categoryLabel: "Nature & Adventure",
    title: "Rainforest Zip-lining",
    image: "ziplining.jpeg",
    alt: "Person zip-lining above tropical vegetation",
    location: "Tropical Rainforest",
    description:
      "Experience a different perspective of Taniti's rainforest through zip-lining.",
    details:
      "Confirm operator requirements, safety instructions, and availability before participating in a zip-lining activity.",
    bookable: true,
    bookingLabel: "Book Zip-lining",
  },

  {
    id: "beaches",
    category: "water",
    categoryLabel: "Beaches & Water",
    title: "Yellow Leaf Bay Beaches",
    image: "beach.jpeg",
    alt: "Sandy tropical beach beside turquoise ocean water",
    location: "Yellow Leaf Bay",
    description:
      "Relax along the beautiful white sandy beaches surrounding Yellow Leaf Bay.",
    details:
      "Many of Taniti's popular beaches are located near Taniti City. Check local swimming conditions before entering the water.",
    bookable: false,
  },

  {
    id: "snorkeling",
    category: "water",
    categoryLabel: "Beaches & Water",
    title: "Snorkeling",
    image: "snorkeling.jpeg",
    alt: "Underwater tropical snorkeling scenery",
    location: "Taniti",
    description:
      "Discover the underwater surroundings of Taniti through a snorkeling adventure.",
    details:
      "Snorkeling is among the island's recreational activities. Confirm equipment availability and suitable water conditions with local operators.",
    bookable: true,
    bookingLabel: "Book Snorkeling",
  },

  {
    id: "fishing",
    category: "water",
    categoryLabel: "Beaches & Water",
    title: "Fishing Charters",
    image: "fishing.jpeg",
    alt: "Fishing boat on tropical ocean water",
    location: "Taniti",
    description:
      "Enjoy a chartered fishing experience in the waters surrounding the island.",
    details:
      "Chartered fishing tours are available in Taniti. Contact an actual local operator to confirm schedules, equipment, and pricing.",
    bookable: true,
    bookingLabel: "Book Fishing Tour",
  },

  {
    id: "boat-tours",
    category: "sightseeing",
    categoryLabel: "Sightseeing",
    title: "Island Boat Tours",
    image: "boat-tour.jpeg",
    alt: "Tour boat traveling near a tropical coastline",
    location: "Taniti",
    description:
      "Discover the island's coastal landscapes from a different perspective.",
    details:
      "Boat tours are a popular sightseeing option. Routes, departure locations, and availability depend on the local operator.",
    bookable: true,
    bookingLabel: "Book Boat Tour",
  },

  {
    id: "bus-tours",
    category: "sightseeing",
    categoryLabel: "Sightseeing",
    title: "Island Bus Tours",
    image: "hero-island.jpeg",
    alt: "Scenic tropical island landscape",
    location: "Taniti",
    description:
      "Discover different areas of Taniti through an island sightseeing bus tour.",
    details:
      "Bus tours provide another way to explore the island. Confirm tour routes and stops with local operators.",
    bookable: true,
    bookingLabel: "Book Bus Tour",
  },

  {
    id: "helicopter",
    category: "sightseeing",
    categoryLabel: "Sightseeing",
    title: "Helicopter Rides",
    image: "helicopter.jpeg",
    alt: "Helicopter above a scenic landscape",
    location: "Taniti",
    description: "Experience the island's varied landscapes from the air.",
    details:
      "Helicopter rides are available among Taniti's recreational activities. Flights depend on operator availability and suitable conditions.",
    bookable: true,
    bookingLabel: "Book Helicopter Ride",
  },

  {
    id: "taniti-city",
    category: "culture",
    categoryLabel: "Culture",
    title: "Explore Taniti City",
    image: "culture.jpeg",
    alt: "Traditional tropical island architecture",
    location: "Taniti City",
    description:
      "Discover native architecture and explore the island's main urban area.",
    details:
      "Taniti City is relatively flat and walkable, making it suitable for exploring on foot. Nearby beaches surround Yellow Leaf Bay.",
    bookable: false,
  },

  {
    id: "history-museum",
    category: "culture",
    categoryLabel: "Culture",
    title: "Local History Museum",
    image: "museum.jpeg",
    alt: "Museum exhibition and cultural displays",
    location: "Taniti",
    description:
      "Learn about the island's history through a visit to its local museum.",
    details:
      "Check museum opening hours before your visit, particularly during national holidays.",
    bookable: false,
  },

  {
    id: "art-galleries",
    category: "culture",
    categoryLabel: "Culture",
    title: "Art Galleries",
    image: "museum.jpeg",
    alt: "Gallery exhibition interior",
    location: "Taniti",
    description: "Discover artistic experiences at Taniti's local galleries.",
    details:
      "Gallery exhibitions and opening hours may vary. Confirm availability locally before visiting.",
    bookable: false,
  },

  {
    id: "family-entertainment",
    category: "entertainment",
    categoryLabel: "Entertainment",
    title: "Bowling, Cinema & Arcade",
    image: "entertainment.jpeg",
    alt: "Indoor bowling and entertainment venue",
    location: "Taniti",
    description:
      "Enjoy indoor entertainment including bowling, movies, and arcade games.",
    details:
      "These activities provide alternatives to outdoor sightseeing. Many entertainment options are located in the Merriton Landing area.",
    bookable: false,
  },

  {
    id: "nightlife",
    category: "entertainment",
    categoryLabel: "Entertainment",
    title: "Nightlife & Local Pubs",
    image: "nightlife.jpeg",
    alt: "Tropical evening hospitality venue",
    location: "Taniti",
    description:
      "Discover local pubs, a microbrewery, and the island's dance club.",
    details:
      "Taniti's legal drinking age is 18. Alcohol cannot be sold or served between midnight and 9 a.m.",
    bookable: false,
  },
];

/* 2. INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeActivities);

function initializeActivities() {
  const grid = document.getElementById("activity-grid");

  if (!grid) {
    return;
  }

  renderActivities();
  initializeActivityFilters();
  initializeActivityAnchors();

  console.log("Activity directory initialized.");
}

/* 3. GENERATE ACTIVITY CARD */

function createActivityCard(activity) {
  const bookingButton = activity.bookable
    ? `
            <button type="button"
                    class="btn btn-primary booking-btn"
                    data-booking="${activity.title}"
                    data-booking-type="Activity">

                ${activity.bookingLabel}

            </button>
        `
    : "";

  return `

        <article class="content-card activity-card"
                 id="${activity.id}"
                 data-category="${activity.category}">

            <img src="assets/images/${activity.image}"
                 alt="${activity.alt}"
                 class="card-image"
                 loading="lazy">

            <div class="card-body">

                <span class="activity-category">
                    ${activity.categoryLabel}
                </span>

                <h3>${activity.title}</h3>

                <p class="activity-location">
                    ${activity.location}
                </p>

                <p class="activity-description">
                    ${activity.description}
                </p>

                <details class="activity-details">

                    <summary>
                        View Details
                    </summary>

                    <p>${activity.details}</p>

                </details>

                ${bookingButton}

            </div>

        </article>

    `;
}

/* 4. RENDER ACTIVITY DIRECTORY */

function renderActivities() {
  const grid = document.getElementById("activity-grid");

  grid.innerHTML = activities.map(createActivityCard).join("");

  applyActivityFilter("all");
}

/* 5. FILTER ACTIVITIES */

function applyActivityFilter(category) {
  const cards = document.querySelectorAll(".activity-card");

  const filterButtons = document.querySelectorAll(".filter-btn");

  const countElement = document.getElementById("activity-count");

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
    const isActive = button.dataset.filter === category;

    button.setAttribute("aria-pressed", String(isActive));
  });

  if (countElement) {
    countElement.textContent = `Showing ${visibleCount} of ${activities.length} experiences`;
  }
}

/* 6. REGISTER FILTER BUTTON EVENTS */

function initializeActivityFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      /// Remove stale activity anchors when changing filters.
      if (window.location.hash && window.location.hash !== "#experiences") {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      }

      applyActivityFilter(button.dataset.filter);
    });
  });
}

/* 7. SUPPORT DIRECT ACTIVITY LINKS */

function initializeActivityAnchors() {
  function revealActivityFromHash() {
    const activityId = window.location.hash.slice(1);

    const activity = activities.find(function (item) {
      return item.id === activityId;
    });

    if (!activity) {
      return;
    }

    applyActivityFilter(activity.category);

    const target = document.getElementById(activity.id);

    if (target) {
      requestAnimationFrame(function () {
        target.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
      });
    }
  }

  revealActivityFromHash();

  window.addEventListener("hashchange", revealActivityFromHash);
}
