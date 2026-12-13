/* =========================================
   VISIT TANITI
   Global Website Functionality
   ========================================= */

"use strict";

/* 1. NAVIGATION CONFIGURATION */

const navigationItems = [
  {
    id: "home",
    label: "Home",
    href: "index.html",
  },
  {
    id: "activities",
    label: "Things to Do",
    href: "things-to-do.html",
  },
  {
    id: "lodging",
    label: "Where to Stay",
    href: "where-to-stay.html",
  },
  {
    id: "dining",
    label: "Food & Dining",
    href: "food-and-dining.html",
  },
  {
    id: "transportation",
    label: "Transportation",
    href: "transportation.html",
  },
  {
    id: "planning",
    label: "Plan Your Visit",
    href: "plan-your-visit.html",
  },
  {
    id: "about",
    label: "About Taniti",
    href: "about.html",
  },
];

/* 2. APPLICATION INITIALIZATION */

document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
  renderHeader();
  renderFooter();

  initializeMobileMenu();
  updateCopyrightYear();

  console.log("Visit Taniti initialized successfully.");
}

/* 3. GENERATE NAVIGATION LINKS */

function generateNavigationLinks() {
  const currentPage = document.body.dataset.page;

  return navigationItems
    .map(function (item) {
      const isCurrentPage = item.id === currentPage;

      const activeAttribute = isCurrentPage ? 'aria-current="page"' : "";

      return `
            <li>
                <a href="${item.href}"
                   class="nav-link"
                   ${activeAttribute}>
                    ${item.label}
                </a>
            </li>
        `;
    })
    .join("");
}

/* 4. RENDER GLOBAL HEADER */

function renderHeader() {
  const header = document.getElementById("site-header");

  if (!header) {
    return;
  }

  header.innerHTML = `
        <div class="container header-inner">

            <a href="index.html"
               class="brand"
               aria-label="Visit Taniti home">

                <img src="assets/icons/logo.svg"
                     class="brand-logo"
                     width="48"
                     height="48"
                     alt="">

                <div class="brand-text">

                    <span class="brand-name">
                        Visit Taniti
                    </span>

                    <span class="brand-tagline">
                        Discover your island escape
                    </span>

                </div>

            </a>

            <button type="button"
                    class="menu-toggle"
                    id="menu-toggle"
                    aria-label="Open navigation menu"
                    aria-expanded="false"
                    aria-controls="main-nav">

                <span class="menu-icon" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>

                <span id="menu-label">Menu</span>

            </button>

            <nav class="main-nav"
                 id="main-nav"
                 aria-label="Main navigation">

                <ul class="nav-list">
                    ${generateNavigationLinks()}
                </ul>

            </nav>

        </div>
    `;
}

/* 5. RENDER GLOBAL FOOTER */

function renderFooter() {
  const footer = document.getElementById("site-footer");

  if (!footer) {
    return;
  }

  footer.innerHTML = `
        <div class="container">

            <div class="footer-grid">

                <div class="footer-about">

                    <span class="footer-brand-name">
                        Visit Taniti
                    </span>

                    <p class="footer-description">
                        Discover tropical beaches, beautiful
                        landscapes, and unforgettable experiences
                        on the island of Taniti.
                    </p>

                </div>

                <div>

                    <h2 class="footer-heading">
                        Explore Taniti
                    </h2>

                    <ul class="footer-links">

                        <li>
                            <a href="things-to-do.html">
                                Things to Do
                            </a>
                        </li>

                        <li>
                            <a href="where-to-stay.html">
                                Where to Stay
                            </a>
                        </li>

                        <li>
                            <a href="food-and-dining.html">
                                Food &amp; Dining
                            </a>
                        </li>

                    </ul>

                </div>

                <div>

                    <h2 class="footer-heading">
                        Plan Your Vacation
                    </h2>

                    <ul class="footer-links">

                        <li>
                            <a href="transportation.html">
                                Transportation
                            </a>
                        </li>

                        <li>
                            <a href="plan-your-visit.html">
                                Plan Your Visit
                            </a>
                        </li>

                        <li>
                            <a href="about.html">
                                About Taniti
                            </a>
                        </li>

                    </ul>

                </div>

            </div>

            <div class="footer-bottom">

                <p>
                    &copy; <span id="current-year">2026</span>
                    Visit Taniti.
                </p>

                <p>
                    Fictional destination |
                    Educational website prototype
                </p>

            </div>

        </div>
    `;
}

/* 6. MOBILE MENU FUNCTIONALITY */

function initializeMobileMenu() {
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("main-nav");
  const menuLabel = document.getElementById("menu-label");

  if (!menuButton || !navigation || !menuLabel) {
    return;
  }

  const mobileViewport = window.matchMedia("(max-width: 1100px)");

  /* Update Menu State */

  function setMenuState(isOpen) {
    navigation.classList.toggle("is-open", isOpen);

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );

    menuLabel.textContent = isOpen ? "Close" : "Menu";
  }

  /* Toggle Menu */

  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);
  });

  /* Close When Navigation Link Is Selected */

  navigation.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenuState(false);
    }
  });

  /* Close With Escape Key */

  document.addEventListener("keydown", function (event) {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {
      setMenuState(false);
      menuButton.focus();
    }
  });

  /* Close When Clicking Outside Navigation */

  document.addEventListener("click", function (event) {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    const clickedInsideMenu =
      navigation.contains(event.target) || menuButton.contains(event.target);

    if (isOpen && !clickedInsideMenu) {
      setMenuState(false);

      if (navigation.contains(document.activeElement)) {
        menuButton.focus();
      }
    }
  });

  /* Reset Menu When Returning to Desktop */

  mobileViewport.addEventListener("change", function (event) {
    if (!event.matches) {
      setMenuState(false);
    } else if (navigation.contains(document.activeElement)) {
      setMenuState(false);
      menuButton.focus();
    }
  });
}

/* 7. DYNAMIC COPYRIGHT YEAR */

function updateCopyrightYear() {
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}
