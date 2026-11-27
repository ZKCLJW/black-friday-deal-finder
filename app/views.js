// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.

import { categories, discountPct, saving, stores, verdict } from "./data.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) =>
  n % 1 === 0 ? `$${n.toLocaleString("en-US")}` : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export function stats(deals) {
  const real = deals.filter((d) => discountPct(d) >= 40).length;
  const best = Math.max(...deals.map(discountPct));
  return `<div class="stats">
  <div><strong>${deals.length}</strong><span>deals, checked by hand</span></div>
  <div><strong>${stores.length}</strong><span>stores compared</span></div>
  <div><strong>${real}</strong><span>real deals (40%+ off)</span></div>
  <div><strong>${best}%</strong><span>deepest cut on the board</span></div>
</div>`;
}

export function board(deals) {
  const chips = ["All", ...categories]
    .map((c) => `<button class="chip${c === "All" ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`)
    .join("");
  const storeOpts = ["All stores", ...stores].map((s) => `<option>${escape(s)}</option>`).join("");
  return `<section class="hero">
  <h1>Black Friday deals, checked before they are listed</h1>
  <p class="sub">Every deal below was found and read by our agent on Black Friday itself — the store, the sale price,
  the usual price, and the time it was checked. A signal on each card says how real the deal is, and the fine print
  says where the price was read. No deal is listed that a store or a deals source did not show that day.</p>
  ${stats(deals)}
</section>
<section class="controls">
  <label class="search">Search <input type="search" id="q" placeholder="Try &quot;AirPods&quot;, &quot;OLED&quot;, &quot;TV&quot;…"></label>
  <div class="chips" id="cats">${chips}</div>
  <div class="row">
    <label>Store <select id="store">${storeOpts}</select></label>
    <label>Discount <select id="mindisc">
      <option value="0">Any discount</option>
      <option value="25">25% off or more</option>
      <option value="40">40% off or more</option>
      <option value="50">50% off or more</option>
    </select></label>
    <label>Sort <select id="sort">
      <option value="pct">Biggest discount</option>
      <option value="save">Biggest saving ($)</option>
      <option value="price">Lowest price</option>
      <option value="name">Name A–Z</option>
    </select></label>
    <label class="check"><input type="checkbox" id="realonly"> Real deals only</label>
  </div>
  <p class="count" id="count"></p>
</section>
<section class="grid" id="grid"></section>`;
}

export function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">−${discountPct(d)}%</span></p>
  <p class="save">You save ${usd(saving(d))}</p>
  <p class="verdict ${v.cls}">${v.label}</p>
  <p class="meta">Checked ${day(d.checked)}<br>Read in ${escape(d.source)}</p>
  <p class="links"><a class="btn" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)}</a>
  <a class="detail" href="#/deal/${encodeURIComponent(d.id)}">Why this price?</a></p>
</article>`;
}

export function grid(deals) {
  if (deals.length === 0) return `<p class="none">No deal matches those filters. Loosen a filter — the board only lists deals we checked.</p>`;
  return deals.map(card).join("");
}

export function detail(d) {
  const v = verdict(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="sheet">
  <div class="top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">−${discountPct(d)}%</span></p>
  <p class="verdict ${v.cls}">${v.label}</p>
  <h2>Why this signal</h2>
  <p>${escape(d.note)}</p>
  <p class="rule">How the signal works: <strong>Real deal</strong> is 40% or more off the usual price,
  <strong>Good price</strong> is 25–39% off, <strong>Modest cut</strong> is under 25%. The percent is only a
  starting point — the note above says when a list price was raised or a launch price makes the cut look
  bigger than it is.</p>
  <h2>The facts</h2>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>You save</dt><dd>${usd(saving(d))} (${discountPct(d)}%)</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener">View it at ${escape(d.store)}</a></p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
