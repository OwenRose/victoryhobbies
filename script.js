const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const galleryDialog = document.querySelector("#track-gallery");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryStatus = document.querySelector("#gallery-status");
const trackGalleries = {
  drift: {
    number: "01",
    title: "DRIFT TRACK",
    media: [
      { src: "assets/drift-track/drift-track-overview-3.jpeg", name: "Drift track overview", type: "image/jpeg" },
      { src: "assets/drift-track/drift-track-overview-1.jpeg", name: "Drift track overview", type: "image/jpeg" },
      { src: "assets/drift-track/drift-track-overview-2.jpeg", name: "Drift track from the opposite side", type: "image/jpeg" },
    ],
  },
  crawler: { number: "02", title: "CRAWLER AREA", media: [] },
  "mini-z": { number: "03", title: "MINI-Z TRACK", media: [] },
};
const galleryNumber = galleryDialog.querySelector(".gallery-number");
const galleryTitle = galleryDialog.querySelector("#gallery-title");
const galleryClose = galleryDialog.querySelector(".gallery-close");

function setGalleryStatus(message, isError = false) {
  galleryStatus.textContent = message;
  galleryStatus.classList.toggle("is-error", isError);
}

function renderGallery(gallery) {
  galleryGrid.replaceChildren();

  if (gallery.media.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "gallery-empty";
    const checkers = document.createElement("span");
    checkers.className = "empty-checkers";
    checkers.setAttribute("aria-hidden", "true");
    const tireMark = document.createElement("span");
    tireMark.className = "empty-tire-mark";
    tireMark.setAttribute("aria-hidden", "true");
    tireMark.textContent = "〰";
    const title = document.createElement("strong");
    title.textContent = "PHOTOS COMING SOON";
    const detail = document.createElement("span");
    detail.textContent = "This track's gallery is ready for its first lap.";
    emptyState.append(checkers, tireMark, title, detail);
    galleryGrid.append(emptyState);
    return;
  }

  gallery.media.forEach((item) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    const media = document.createElement(item.type.startsWith("video/") ? "video" : "img");
    if (media instanceof HTMLVideoElement) {
      media.controls = true;
      media.preload = "metadata";
      media.playsInline = true;
      media.setAttribute("aria-label", item.name);
    } else {
      media.alt = item.name;
      media.loading = "eager";
      media.decoding = "async";
    }
    media.addEventListener("error", () => {
      setGalleryStatus(`Could not load ${item.name}. Check that the image is included when the website is published.`, true);
    }, { once: true });
    media.src = new URL(item.src, document.baseURI).href;

    const caption = document.createElement("figcaption");
    const name = document.createElement("span");
    name.textContent = item.name;
    caption.append(name);
    figure.append(media, caption);
    galleryGrid.append(figure);
  });
}

document.querySelectorAll(".gallery-button[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    const gallery = trackGalleries[button.dataset.gallery];
    if (!gallery) {
      setGalleryStatus("This track gallery is unavailable.", true);
      return;
    }

    galleryNumber.textContent = gallery.number;
    galleryClose.setAttribute("aria-label", `Close ${gallery.title.toLowerCase()} gallery`);
    galleryTitle.replaceChildren(
      document.createTextNode(gallery.title),
      document.createElement("br"),
    );
    const galleryLabel = document.createElement("span");
    galleryLabel.textContent = "GALLERY.";
    galleryTitle.append(galleryLabel);
    galleryDialog.showModal();
    setGalleryStatus("");
    renderGallery(gallery);
  });
});

document.querySelector(".gallery-close").addEventListener("click", () => galleryDialog.close());

galleryDialog.addEventListener("close", () => {
  galleryGrid.replaceChildren();
  setGalleryStatus("");
});
