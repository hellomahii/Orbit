
"use strict";


const documentaries = [
  {
    id: 1,
    title: "The Red Planet",
    category: "planets",
    label: "PLANETARY WORLDS",
    description:
      "A closer look at Mars, its ancient landscapes, and the search for signs of past life.",
    image:
      "https://science.nasa.gov/wp-content/uploads/2024/03/pia04304-mars.jpg?resize=2000,1896",
    videoId: "D8pnmwOXhoY"
  },
  {
    id: 2,
    title: "Beyond the Milky Way",
    category: "galaxies",
    label: "DEEP SPACE",
    description:
      "Explore vast galaxies, distant stars, and the structures that shape the observable universe.",
    image:
      "https://assets.science.nasa.gov/dynamicimage/assets/science/astro/universe/internal_resources/375/Seyfert-1.jpeg?w=1200&h=1073&fit=clip&crop=faces%2Cfocalpoint",
    videoId: "libKVRa01L8"
  },
  {
    id: 3,
    title: "The Mission to Saturn",
    category: "missions",
    label: "SPACE EXPLORATION",
    description:
      "Discover the spacecraft and scientific observations that transformed our view of Saturn.",
    image:
      "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA01364-1.jpg?w=1200&h=1500&fit=clip&crop=faces%2Cfocalpoint",
    videoId: "epZdZaEQhS0"
  },
  {
    id: 4,
    title: "The Mystery of Black Holes",
    category: "black-holes",
    label: "COSMIC MYSTERIES",
    description:
      "Travel to the edge of our understanding of gravity, spacetime, and black holes.",
    image:
      "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/06/PIA16695_large.jpg?w=1920&h=1080&fit=clip&crop=faces%2Cfocalpoint",
    videoId: "e-P5IFTqB98"
  }
];


const documentaryGrid = document.getElementById("documentaryGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMessage = document.getElementById("emptyMessage");

const videoDialog = document.getElementById("videoDialog");
const videoTitle = document.getElementById("videoTitle");
const videoContainer = document.getElementById("videoContainer");
const videoDescription = document.getElementById("videoDescription");
const closeDialog = document.getElementById("closeDialog");

const libraryTabs = document.querySelectorAll(".library-tab");

const recentCount = document.getElementById("recentCount");


const watchlistCount = document.getElementById("watchlistCount");
const favouritesCount = document.getElementById("favouritesCount");

let recentlyWatched = loadSavedItems("orbit-recent");



let selectedCategory = "all";


let selectedView = "all";

function loadSavedItems(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");

    if (
      Array.isArray(saved) &&
      saved.every(id => Number.isInteger(id))
    ) {
      return saved;
    }
  } catch (error) {
    console.warn("Could not load saved items:", error);
  }

  return [];
}

let watchlist = loadSavedItems("orbit-watchlist");
let favourites = loadSavedItems("orbit-favourites");

function saveCollection(key, collection) {
  try {
    localStorage.setItem(key, JSON.stringify(collection));
    return true;
  } catch (error) {
    console.warn("Could not save collection:", error);
    return false;
  }
}


function updateLibraryCounts() {
  watchlistCount.textContent = watchlist.length;
  favouritesCount.textContent = favourites.length;
  recentCount.textContent = recentlyWatched.length;
}




function displayDocumentaries(items) {
  documentaryGrid.innerHTML = "";

  items.forEach(function (doc) {
    const card = document.createElement("article");
    card.className = "documentary-card";

 
card.innerHTML = `
  <div class="card-image">
    <img
      src="${doc.image}"
      alt="${doc.title}"
      loading="lazy"
    >

    <span class="card-number">
      NO. ${String(doc.id).padStart(2, "0")}
    </span>
  </div>

  <div class="card-content">
    <span class="card-label">${doc.label}</span>

    <h3>${doc.title}</h3>

    <p>${doc.description}</p>

    <div class="card-actions">
      <button
        class="card-watch"
        type="button"
        data-action="watch"
      >
        Watch documentary <span>↗</span>
      </button>

      <button
        class="save-btn ${watchlist.includes(doc.id) ? "is-saved" : ""}"
        type="button"
        data-action="watchlist"
        aria-pressed="${watchlist.includes(doc.id)}"
        aria-label="${watchlist.includes(doc.id) ? "Remove from" : "Add to"} watchlist"
        title="Toggle watchlist"
      >
        <span>▣</span>
        ${watchlist.includes(doc.id) ? "Saved" : "Watch later"}
      </button>

      <button
        class="favourite-btn ${favourites.includes(doc.id) ? "is-favourite" : ""}"
        type="button"
        data-action="favourites"
        aria-pressed="${favourites.includes(doc.id)}"
        aria-label="${favourites.includes(doc.id) ? "Remove from" : "Add to"} favourites"
        title="Toggle favourite"
      >
        ${favourites.includes(doc.id) ? "♥" : "♡"}
      </button>
    </div>
  </div>
`;

    
card.querySelector('[data-action="watch"]').addEventListener("click", function () {
  openDocumentary(doc);
});

card.querySelector('[data-action="watchlist"]').addEventListener("click", function () {
  toggleCollection("watchlist", doc.id);
});

card.querySelector('[data-action="favourites"]').addEventListener("click", function () {
  toggleCollection("favourites", doc.id);
});


    documentaryGrid.appendChild(card);
  });

  emptyMessage.hidden = items.length !== 0;
}


function filterDocumentaries() {
  const searchTerm = searchInput.value.toLowerCase().trim();

    
const filteredItems = documentaries.filter(function (doc) {
  const matchesCategory =
    selectedCategory === "all" ||
    doc.category === selectedCategory;

  const searchableText =
    `${doc.title} ${doc.description} ${doc.label} ${doc.category}`
      .toLowerCase();

  const matchesSearch = searchableText.includes(searchTerm);

  
const matchesView =
  selectedView === "all" ||
  (selectedView === "watchlist" && watchlist.includes(doc.id)) ||
  (selectedView === "favourites" && favourites.includes(doc.id)) ||
  (selectedView === "recent" && recentlyWatched.includes(doc.id));


  return matchesCategory && matchesSearch && matchesView;
});


  displayDocumentaries(filteredItems);
}

searchInput.addEventListener("input", filterDocumentaries);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedCategory = button.dataset.category;

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterDocumentaries();
  });
});



function openDocumentary(doc) {
  const updatedHistory = [
    doc.id,
    ...recentlyWatched.filter(id => id !== doc.id)
  ].slice(0, 10);

  if (saveCollection("orbit-recent", updatedHistory)) {
    recentlyWatched = updatedHistory;
    updateLibraryCounts();
  }

  videoTitle.textContent = doc.title;
  videoDescription.textContent = doc.description;

  videoContainer.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${doc.videoId}?autoplay=1"
      title="${doc.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>
  `;

  videoDialog.showModal();
}



function closeVideo() {
  videoDialog.close();

  videoContainer.innerHTML = "";
}

closeDialog.addEventListener("click", closeVideo);

videoDialog.addEventListener("click", function (event) {
  if (event.target === videoDialog) {
    closeVideo();
  }
});

videoDialog.addEventListener("close", function () {
  videoContainer.innerHTML = "";
});


displayDocumentaries(documentaries);

console.log("ORBIT initialized successfully.");
console.log("Documentary cards:", documentaryGrid.children.length);


function toggleCollection(type, id) {
  const isWatchlist = type === "watchlist";

  const collection = isWatchlist ? watchlist : favourites;
  const storageKey = isWatchlist
    ? "orbit-watchlist"
    : "orbit-favourites";

  const wasSaved = collection.includes(id);

  const updatedCollection = wasSaved
    ? collection.filter(itemId => itemId !== id)
    : [...collection, id];

  if (!saveCollection(storageKey, updatedCollection)) {
    alert("Your browser could not save this change.");
    return;
  }

  if (isWatchlist) {
    watchlist = updatedCollection;
  } else {
    favourites = updatedCollection;
  }

  updateLibraryCounts();
  filterDocumentaries();
}

libraryTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    selectedView = tab.dataset.view;

    libraryTabs.forEach(function (button) {
      button.classList.remove("active");
    });

    tab.classList.add("active");
    filterDocumentaries();
  });
});

updateLibraryCounts();
displayDocumentaries(documentaries);




const universeCards = document.querySelectorAll("[data-explore-category]");

universeCards.forEach(function (card) {
  card.addEventListener("click", function () {
    selectedCategory = card.dataset.exploreCategory;
    selectedView = "all";

    filterButtons.forEach(function (button) {
      button.classList.toggle(
        "active",
        button.dataset.category === selectedCategory
      );
    });

    libraryTabs.forEach(function (tab) {
      tab.classList.toggle("active", tab.dataset.view === "all");
    });

    filterDocumentaries();

    document.getElementById("documentaries").scrollIntoView({
      behavior: "smooth"
    });
  });
});


const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sidebarClose = document.getElementById("sidebarClose");

function openSidebar() {
  sidebar.classList.add("is-open");
  sidebarOverlay.classList.add("is-visible");
  document.body.classList.add("sidebar-open");

  sidebar.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  sidebarClose.focus();
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  sidebarOverlay.classList.remove("is-visible");
  document.body.classList.remove("sidebar-open");

  sidebar.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.focus();
}

menuToggle.addEventListener("click", openSidebar);
sidebarClose.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

sidebar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeSidebar);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    closeSidebar();
  }
});

