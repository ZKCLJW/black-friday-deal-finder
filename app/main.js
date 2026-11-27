// A Black Friday deal finder: every deal checked by the agent, with search and filters by category, store and
// discount, and a page for each deal. The deals are in data.js, so the site needs no network to show them; each
// deal links out to its store.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with the reason for its signal
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals, discountPct, saving } from "./data.js";
import { board, detail, grid, missing } from "./views.js";

const app = document.getElementById("app");
const state = { q: "", cat: "All", store: "All stores", mindisc: 0, sort: "pct", realOnly: false };

function visible() {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter(
    (d) =>
      (state.cat === "All" || d.category === state.cat) &&
      (state.store === "All stores" || d.store === state.store) &&
      discountPct(d) >= state.mindisc &&
      (!state.realOnly || discountPct(d) >= 40) &&
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  const by = {
    pct: (a, b) => discountPct(b) - discountPct(a),
    save: (a, b) => saving(b) - saving(a),
    price: (a, b) => a.price - b.price,
    name: (a, b) => a.title.localeCompare(b.title),
  }[state.sort];
  return out.sort(by);
}

function paint() {
  const out = visible();
  document.getElementById("grid").innerHTML = grid(out);
  document.getElementById("count").textContent =
    `Showing ${out.length} of ${deals.length} checked deals` +
    (state.realOnly ? " — real deals only (40%+ off)" : "") +
    (state.cat !== "All" ? ` — category: ${state.cat}` : "") +
    (state.store !== "All stores" ? ` — store: ${state.store}` : "") +
    (state.mindisc > 0 ? ` — at least ${state.mindisc}% off` : "") +
    (state.q ? ` — matching "${state.q}"` : "");
}

function wire() {
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.q = q.value;
    paint();
  });
  document.getElementById("cats").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    for (const b of document.querySelectorAll(".chip")) b.classList.toggle("on", b === btn);
    paint();
  });
  const store = document.getElementById("store");
  store.addEventListener("change", () => {
    state.store = store.value;
    paint();
  });
  const mindisc = document.getElementById("mindisc");
  mindisc.addEventListener("change", () => {
    state.mindisc = Number(mindisc.value);
    paint();
  });
  const sort = document.getElementById("sort");
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    paint();
  });
  const realonly = document.getElementById("realonly");
  realonly.addEventListener("change", () => {
    state.realOnly = realonly.checked;
    paint();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Checked Deals`;
    app.innerHTML = found ? detail(found) : missing();
  } else {
    document.title = "Checked Deals — Black Friday Deal Finder";
    app.innerHTML = board(deals);
    wire();
    paint();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
