import { groups } from "./data.js?v=20261226-r2";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function externalLink(url, className, text) {
  const link = element("a", className, text);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.addEventListener("click", (event) => event.stopPropagation());
  return link;
}

function createGithubFlyout(item) {
  const flyout = element("div", "github-flyout");
  flyout.appendChild(element("p", "github-flyout-title", "SELECTED WORKS"));
  const list = element("ul", "github-list");

  for (const work of item.works) {
    const li = element("li");
    const link = externalLink(work.url);
    const summary = element("span", "work-summary");
    summary.append(
      element("span", "work-name", work.name),
      element("small", "work-role", work.role)
    );
    const icon = element("span", "work-icon", work.icon);
    const arrow = element("span", "external", "↗");
    icon.setAttribute("aria-hidden", "true");
    arrow.setAttribute("aria-hidden", "true");
    link.append(icon, summary, arrow);
    li.appendChild(link);
    list.appendChild(li);
  }
  flyout.appendChild(list);
  return flyout;
}

export function createCardRenderer({ mobile = false, showDetail = () => {}, hideDetail = () => {} } = {}) {
  let active = null;

  function closeCards({ restoreFocus = false } = {}) {
    if (active) {
      active.card.classList.remove("active");
      active.trigger.setAttribute("aria-expanded", "false");
      if (active.panel) active.panel.hidden = true;
      if (restoreFocus) active.trigger.focus();
      active = null;
    }
    hideDetail();
  }

  function createCard(item, groupName, index) {
    const card = element("div", groupName === "projects" ? "project-card" : "skill-card");
    if (item.type === "github") card.classList.add("github-card");
    if (item.featured) card.classList.add("featured-card");

    const trigger = element("button", "card-trigger");
    trigger.type = "button";
    trigger.setAttribute("aria-expanded", "false");
    const icon = element("span", "card-icon", item.icon);
    icon.setAttribute("aria-hidden", "true");
    trigger.append(icon, element("span", "card-name", item.name));
    if (item.works) trigger.appendChild(element("span", "score", String(item.works.length).padStart(2, "0")));
    else if (item.evidence) trigger.appendChild(element("span", "evidence-label", item.evidence));
    else if (item.score !== undefined) trigger.appendChild(element("span", "score", String(item.score)));
    if (item.badge) trigger.appendChild(element("span", "badge", item.badge));

    card.appendChild(trigger);
    let panel = null;
    if (item.type === "github") {
      panel = createGithubFlyout(item);
    } else if (mobile) {
      panel = element("div", "mobile-card-detail");
      panel.appendChild(element("p", "", item.detail));
      if (item.url) panel.appendChild(externalLink(item.url, "mobile-detail-link", (item.linkLabel || "View repository") + " ↗"));
    }
    if (panel) {
      panel.id = `card-detail-${groupName}-${index}`;
      panel.hidden = true;
      trigger.setAttribute("aria-controls", panel.id);
      card.appendChild(panel);
    } else {
      trigger.setAttribute("aria-controls", "detail-pop");
    }

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const alreadyActive = active?.card === card;
      closeCards();
      if (alreadyActive) return;
      active = { card, trigger, panel };
      card.classList.add("active");
      trigger.setAttribute("aria-expanded", "true");
      if (panel) panel.hidden = false;
      else showDetail(item);
    });
    panel?.addEventListener("click", (event) => event.stopPropagation());
    return card;
  }

  function renderCards() {
    closeCards();
    for (const [groupName, items] of Object.entries(groups)) {
      const container = document.getElementById(groupName === "projects" ? "project-items" : groupName + "-items");
      container.replaceChildren(...items.map((item, index) => createCard(item, groupName, index)));
    }
  }

  return { renderCards, closeCards };
}
