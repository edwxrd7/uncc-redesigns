console.log("Script loaded successfully");
async function loadComponent(id, file) {
  const response = await fetch(file);
  document.getElementById(id).innerHTML = await response.text();
}

async function initialize() {
  await loadComponent("header-placeholder", "header.html");
  await loadComponent("footer-placeholder", "footer.html");
  await loadComponent("quick-access-placeholder", "quick-access.html");

  initializeSearch();
  initializeQuickAccess();
}

initialize();
function initializeSearch() {
  const searchType = document.getElementById("search-type");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");

  // Website search directory
  const pages = {
    home: "index.html",
    admissions: "admissions.html",
    "financial aid": "financial-aid.html",
    fafsa: "financial-aid.html",
    scholarships: "scholarships.html",
    housing: "housing.html",
  };

  // Update placeholder when search scope changes
  searchType.addEventListener("change", () => {
    searchInput.placeholder =
      searchType.value === "page"
        ? "Search current page..."
        : "Search website...";
  });

  // Handle searches
  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) return;

    if (searchType.value === "page") {
      if (!window.find(query)) {
        alert("No matching text found.");
      }
    } else {
      const match = Object.keys(pages).find((topic) => topic.includes(query));

      if (match) {
        window.location.href = pages[match];
      } else {
        alert("No matching pages found.");
      }
    }
  }

  searchBtn.addEventListener("click", performSearch);

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      performSearch();
    }
  });
}
function initializeQuickAccess() {
  const button = document.getElementById("quick-access-btn");
  const panel = document.getElementById("quick-access-panel");

  button.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });
}
