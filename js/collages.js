// Draws the collages from collages-data.js. You should not need to edit this file.
const DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function shopLink(item, props) {
  return el("a", { href: item.link, target: "_blank", rel: "sponsored nofollow noopener", ...props });
}

function createDot(item) {
  const dot = shopLink(item, { className: "dot", title: item.name, ariaLabel: `Shop ${item.name} on Amazon` });
  dot.style.left = `${item.x}%`;
  dot.style.top = `${item.y}%`;
  return dot;
}

function createItemButton(item) {
  return el("li", {}, shopLink(item, { className: "button glass", textContent: item.name }));
}

function createCollage({ title, image, items }) {
  return el("article", { className: "collage" },
    el("h2", { textContent: title }),
    el("div", { className: "collage-picture" }, el("img", { src: image, alt: title }), ...items.map(createDot)),
    el("ul", { className: "collage-items" }, ...items.map(createItemButton)));
}

function showCollages(container, collages) {
  if (!collages.length) return;
  container.replaceChildren(
    el("p", { className: "disclosure", textContent: DISCLOSURE }),
    ...collages.map(createCollage));
}

const collagesContainer = document.querySelector("[data-season]");
showCollages(collagesContainer, COLLAGES[collagesContainer.dataset.season] || []);
