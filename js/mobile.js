import { createCardRenderer } from "./cards.js?v=20261226-r2";

const { renderCards, closeCards } = createCardRenderer({ mobile: true });

// Keep keyboard order consistent with the compact mobile layout.
const projects = document.querySelector(".cluster.projects");
const problem = document.querySelector(".cluster.problem");
problem.before(projects);

renderCards();

document.addEventListener("click", () => closeCards());
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCards({ restoreFocus: true });
});
