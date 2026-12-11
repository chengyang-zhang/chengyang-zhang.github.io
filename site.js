function updateNavigation() {
  const hash = window.location.hash;
  const currentSection = hash === "#paper-spthn" ? "#research" : hash || "#top";

  for (const link of document.querySelectorAll(".main-nav a")) {
    if (link.hash === currentSection) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", updateNavigation);
updateNavigation();

const filterGroup = document.querySelector(".filters");
const updateList = document.querySelector(".update-list");
const moreUpdates = document.querySelector(".more-updates");
const categoryLabels = {
  paper: "Paper",
  experience: "Experience",
  project: "Project"
};
const sortedUpdates = [...updates].sort((a, b) => b.date.localeCompare(a.date));
const availableCategories = new Set(sortedUpdates.map(update => update.category));
const firstPageSize = 5;
let selectedCategory = "all";
let showAll = false;

function makeUpdateRow(update) {
  const row = document.createElement("li");
  row.className = "update-row";

  const date = document.createElement("time");
  date.dateTime = update.date;
  date.textContent = update.date.replaceAll("-", ".");

  const copy = document.createElement("div");
  copy.className = "update-copy";
  const heading = document.createElement("h3");
  const title = update.submittedTo ?? update.title;

  if (update.link) {
    const link = document.createElement("a");
    link.href = update.link;
    link.textContent = title;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = update.link.startsWith("#") ? "→" : "↗";
    link.append(arrow);
    heading.append(link);
  } else {
    heading.textContent = title;
  }

  copy.append(heading);
  if (update.submittedTo) {
    row.classList.add("submission-row");
    const metadata = document.createElement("p");
    metadata.className = "submission-meta";
    const status = document.createElement("span");
    status.className = "submission-status";
    status.textContent = "Submitted";
    metadata.append(status, "First author");
    copy.append(metadata);
    row.append(date, copy);
    return row;
  }

  if (update.description) {
    const description = document.createElement("p");
    description.textContent = update.description;
    copy.append(description);
  }

  const marker = document.createElement("div");
  marker.className = "update-marker";
  if (update.logo) {
    row.classList.add("has-logo");
    const logo = document.createElement("img");
    logo.className = "school-logo";
    logo.src = update.logo;
    logo.alt = "";
    marker.append(logo);
  } else {
    const category = document.createElement("span");
    category.className = "update-category";
    category.dataset.category = update.category;
    category.textContent = categoryLabels[update.category];
    marker.append(category);
  }
  row.append(date, marker, copy);
  return row;
}

function renderUpdates() {
  const matchingUpdates = selectedCategory === "all"
    ? sortedUpdates
    : sortedUpdates.filter(update => update.category === selectedCategory);

  if (matchingUpdates.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No news in this category yet.";
    updateList.replaceChildren(empty);
  } else {
    const visibleUpdates = showAll ? matchingUpdates : matchingUpdates.slice(0, firstPageSize);
    updateList.replaceChildren(...visibleUpdates.map(makeUpdateRow));
  }

  moreUpdates.hidden = matchingUpdates.length <= firstPageSize;
  moreUpdates.setAttribute("aria-expanded", String(showAll));
  moreUpdates.textContent = showAll
    ? "Show less ↑"
    : `View all ${matchingUpdates.length} updates ↓`;
}

for (const filter of filterGroup.querySelectorAll("button")) {
  filter.hidden = filter.dataset.category !== "all" && !availableCategories.has(filter.dataset.category);
  filter.addEventListener("click", () => {
    filterGroup.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    filter.setAttribute("aria-pressed", "true");
    selectedCategory = filter.dataset.category;
    showAll = false;
    renderUpdates();
  });
}

moreUpdates.addEventListener("click", () => {
  showAll = !showAll;
  renderUpdates();
});

filterGroup.hidden = availableCategories.size < 2;
renderUpdates();

const visitorCard = document.querySelector(".visitor-card");
const localHosts = ["localhost", "127.0.0.1", "[::1]"];
if (window.location.protocol === "https:" && !localHosts.includes(window.location.hostname)) {
  const map = visitorCard.querySelector(".visitor-map-live");
  const mapLink = visitorCard.querySelector(".visitor-map-link");
  const preview = visitorCard.querySelector(".visitor-map-preview");
  const status = visitorCard.querySelector(".visitor-status");
  const details = visitorCard.querySelector(".visitor-details");

  status.textContent = "Updating visitor statistics…";
  mapLink.href = visitorCard.dataset.statsUrl;
  details.href = visitorCard.dataset.statsUrl;
  details.hidden = false;
  map.addEventListener("load", () => {
    preview.hidden = true;
    mapLink.hidden = false;
    status.hidden = true;
  }, { once: true });
  map.addEventListener("error", () => {
    status.textContent = "The map is temporarily unavailable.";
  }, { once: true });
  map.src = visitorCard.dataset.mapUrl;
}
