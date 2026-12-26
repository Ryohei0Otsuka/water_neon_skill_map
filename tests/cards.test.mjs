import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { groups } from "../js/data.js";
import { createCardRenderer } from "../js/cards.js";

// Minimal DOM test double. Tests render and interaction logic without a CDN or browser.
class Node {
  constructor(tag) {
    this.tagName = tag;
    this.className = "";
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.hidden = false;
    this.classList = {
      add: (c) => { this.className += (this.className ? " " : "") + c; },
      contains: (c) => this.className.split(" ").includes(c),
      remove: (c) => { this.className = this.className.split(" ").filter(x => x !== c).join(" "); }
    };
  }
  append(...nodes) { this.children.push(...nodes); }
  appendChild(node) { this.append(node); return node; }
  replaceChildren(...nodes) { this.children = nodes; }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, cb) { this.listeners[name] = cb; }
  focus() { this.focused = true; }
  click() { this.listeners.click?.({ stopPropagation() {} }); }
}

function setup(mobile = false) {
  const containers = Object.fromEntries(["problem", "work", "tech", "project"].map(key => [key + "-items", new Node("div")]));
  globalThis.document = {
    createElement: (tag) => new Node(tag),
    getElementById: (id) => containers[id]
  };
  const state = { detail: null };
  const renderer = createCardRenderer({
    mobile, showDetail: (item) => { state.detail = item; },
    hideDetail: () => { state.detail = null; }
  });
  renderer.renderCards();
  return { ...renderer, containers, state };
}
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("all existing groups render 16 cards and repeated rendering is idempotent", () => {
  const { containers, renderCards } = setup();
  assert.deepEqual(Object.values(containers).map(c => c.children.length), [4, 4, 5, 3]);
  renderCards();
  assert.deepEqual(Object.values(containers).map(c => c.children.length), [4, 4, 5, 3]);
});
test("skill cards expose evidence rather than subjective numerical scores", () => {
  const { containers } = setup();
  for (const groupName of ["problem", "work", "tech"]) {
    for (const item of groups[groupName]) assert.equal(item.score, undefined);
  }
  assert.equal(containers["tech-items"].children[0].children[0].children[2].textContent, "実務");
  assert.equal(containers["tech-items"].children[4].children[0].children[2].textContent, "個人開発");
});
test("desktop opens and closes one detail at a time with a native control", () => {
  const { containers, state, closeCards } = setup();
  const [first, second] = containers["problem-items"].children;
  const a = first.children[0], b = second.children[0];
  assert.equal(a.tagName, "button");
  assert.equal(a.attributes["aria-expanded"], "false");
  a.click();
  assert.equal(state.detail.name, "問題検知");
  assert.equal(a.attributes["aria-expanded"], "true");
  b.click();
  assert.equal(a.attributes["aria-expanded"], "false");
  assert.equal(state.detail.name, "確認観点整理");
  closeCards({ restoreFocus: true });
  assert.equal(b.focused, true);
  assert.equal(state.detail, null);
  assert.equal(b.attributes["aria-expanded"], "false");
});
test("selected works is counted from its seven public URLs and toggles visibility", () => {
  const { containers } = setup();
  const [card] = containers["project-items"].children;
  const [button, flyout] = card.children;
  const list = flyout.children[1];
  assert.equal(button.children[2].textContent, "07");
  assert.equal(flyout.hidden, true);
  button.click();
  assert.equal(flyout.hidden, false);
  assert.equal(list.children.length, 7);
  assert.deepEqual(list.children.map(li => li.children[0].href), groups.projects[0].works.map(w => w.url));
  for (const li of list.children) {
    assert.equal(li.children[0].target, "_blank");
    assert.equal(li.children[0].rel, "noopener noreferrer");
  }
  button.click();
  assert.equal(flyout.hidden, true);
});
test("NEPENTHE is a README case study, not a released product", () => {
  const { containers, state } = setup();
  const [, , card] = containers["project-items"].children;
  card.children[0].click();
  assert.equal(state.detail.name, "NEPENTHE");
  assert.equal(state.detail.url, "https://github.com/Ryohei0Otsuka/NEPENTHE");
  assert.equal(state.detail.badge, "README");
  assert.match(state.detail.detail, /開発中/);
});
test("mobile details and repository links are available only while expanded", () => {
  const { containers } = setup(true);
  const [list, trouble, nepenthe] = containers["project-items"].children;
  const [button, panel] = nepenthe.children;
  assert.equal(panel.hidden, true);
  button.click();
  assert.equal(panel.hidden, false);
  assert.equal(button.attributes["aria-controls"], panel.id);
  assert.equal(panel.children[1].href, "https://github.com/Ryohei0Otsuka/NEPENTHE");
  list.children[0].click();
  assert.equal(panel.hidden, true);
  assert.equal(list.children[1].hidden, false);
  trouble.children[0].click();
  assert.equal(list.children[1].hidden, true);
  assert.equal(trouble.children[1].hidden, false);
});
test("viewport breakpoint is consistent across HTML, loader and CSS", () => {
  for (const file of ["../index.html", "../js/loader.js", "../css/mobile.css"]) assert.match(read(file), /max-width: 1100px/);
  assert.match(read("../css/style.css"), /min-width: 1101px/);
});
test("project links point only to selected public GitHub pages", () => {
  const repos = ["knot-found", "pathless-map", "staff-guard-map", "stuck-map", "trouble-diner", "CSVjoiner", "CardHub", "NEPENTHE"];
  const links = new Set(groups.projects.flatMap(p => p.works?.map(w => w.url) ?? [p.url]));
  assert.deepEqual(links, new Set(repos.map(r => "https://github.com/Ryohei0Otsuka/" + r)));
});
