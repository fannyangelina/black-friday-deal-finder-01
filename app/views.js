// Rendering: one deal card, one detail page. No data lives here — see data.js.
import { CATEGORIES, SIGNALS } from './data.js';

export const money = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const pctOff = (d) => Math.round((1 - d.sale / d.was) * 100);
export const saved = (d) => d.was - d.sale;

export function catLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function cardHTML(d) {
  const sig = SIGNALS[d.signal];
  return `
  <a class="card" href="#/deal/${d.slug}" data-slug="${d.slug}">
    <div class="card-top">
      <span class="store">${esc(d.store)}</span>
      <span class="signal ${d.signal}">${sig.label}</span>
    </div>
    <h2>${esc(d.name)}</h2>
    <p class="cat">${esc(catLabel(d.cat))}</p>
    <div class="price-row">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">${pctOff(d)}% off</span>
    </div>
    <p class="save-line">Save ${money(saved(d))}</p>
    <p class="why">${esc(d.why)}</p>
    ${d.also ? `<p class="also">Also at ${esc(d.also.store)}: ${money(d.also.price)} — ${esc(d.also.note)}</p>` : ''}
    <p class="meta">Checked ${esc('Nov 28, 2026')} · Source: ${esc(d.source)} (${esc(d.srcDate)})</p>
    <p class="card-cta">See the deal</p>
  </a>`;
}

export function detailHTML(d) {
  const sig = SIGNALS[d.signal];
  return `
    <button class="back" id="back-btn" type="button">&larr; Back to all deals</button>
    <div class="card-top" style="margin-top:14px">
      <span class="store">${esc(d.store)}</span>
      <span class="signal ${d.signal}">${sig.label} — ${sig.note}</span>
    </div>
    <h2>${esc(d.name)}</h2>
    <p class="cat">${esc(catLabel(d.cat))}</p>
    <div class="price-row">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">${pctOff(d)}% off</span>
    </div>
    <p class="save-line">You save ${money(saved(d))} off the usual price of ${money(d.was)}.</p>
    <div class="verdict">
      <h3>Is it really a deal? ${sig.label}.</h3>
      <p>${esc(d.why)}</p>
    </div>
    ${d.also ? `<p class="also">Same product elsewhere — ${esc(d.also.store)}: ${money(d.also.price)} (${esc(d.also.note)}).</p>` : ''}
    <div class="facts">
      <div><b>Store:</b> ${esc(d.store)}</div>
      <div><b>Sale price:</b> ${money(d.sale)} &nbsp;·&nbsp; <b>Usual price:</b> ${money(d.was)} &nbsp;·&nbsp; <b>Discount:</b> ${pctOff(d)}%</div>
      <div><b>Checked:</b> Nov 28, 2026</div>
      <div><b>Source:</b> ${esc(d.source)} (${esc(d.srcDate)}) — the price this source showed for this exact product.</div>
      <div><b>Heads up:</b> prices change by the hour on Black Friday weekend. Confirm the price at checkout before you pay.</div>
    </div>
    <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
    <p class="meta">Link goes straight to this product on ${esc(d.store)}.</p>`;
}
