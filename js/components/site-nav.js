// The menu. Add a page here once and it appears in the menu on every page.
const PAGES = [
  { name: "Eden & Thread", file: "index.html" },
  { name: "Winter", file: "winter.html" },
];

customElements.define("site-nav", class extends HTMLElement {
  connectedCallback() {
    const nav = document.createElement("nav");
    nav.className = "nav glass";
    nav.ariaLabel = "Main";
    nav.append(...PAGES.map(createLink));
    this.append(nav);
  }
});

function createLink({ name, file }) {
  const link = document.createElement("a");
  link.className = "button";
  link.href = file;
  link.textContent = name;
  if (pageId(file) === pageId(location.pathname)) link.setAttribute("aria-current", "page");
  return link;
}

// "/winter", "/winter.html" and "winter.html" are the same page; "/" is index.
function pageId(path) {
  return path.split("/").pop().replace(".html", "") || "index";
}
