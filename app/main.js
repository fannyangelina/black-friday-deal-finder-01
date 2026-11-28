// DealHound bootstrap: state, search + filters + sort, hash routing, stats.
import { CHECKED, CATEGORIES, DEALS, STORES } from './data.js';
import { cardHTML, detailHTML, money, pctOff, saved } from './views.js';

const $ = (id) => document.getElementById(id);
const grid = $('grid');
const detail = $('detail');
const empty = $('empty');
const resultLine = $('result-line');
const stats = $('stats');

const state = { q: '', cat: '', store: '', minDiscount: 0, sort: 'discount' };

// Shareable filtered views: ?q=dyson&cat=tvs&store=Amazon&min=40&sort=savings
// deep-links straight into the same filters the page shows, so a filtered
// list can be linked, bookmarked and screenshotted as it really works.
const params = new URLSearchParams(location.search);
if (params.get('q')) state.q = params.get('q');
if (params.get('cat')) state.cat = params.get('cat');
if (params.get('store')) state.store = params.get('store');
if (params.get('min')) state.minDiscount = Number(params.get('min')) || 0;
if (params.get('sort')) state.sort = params.get('sort');
$('q').value = state.q;
$('store').value = state.store;
$('min-discount').value = String(state.minDiscount);
$('sort').value = state.sort;

function totalSaved(list) {
  return list.reduce((sum, d) => sum + saved(d), 0);
}

function renderStats() {
  const best = [...DEALS].sort((a, b) => pctOff(b) - pctOff(a))[0];
  stats.innerHTML =
    `<span><b>${DEALS.length} deals</b> checked</span>` +
    `<span><b>${STORES.length} stores</b> · Amazon, Best Buy, Walmart</span>` +
    `<span><b>${money(totalSaved(DEALS))}</b> total savings if you bought one of each</span>` +
    `<span>Deepest cut: <b>${pctOff(best)}% off</b> the ${best.name.replace(/ \(.*/, '')}</span>`;
}

function buildChips() {
  const chips = $('cat-chips');
  const all = [{ id: '', label: `All (${DEALS.length})` }].concat(
    CATEGORIES.map((c) => ({
      id: c.id,
      label: `${c.label} (${DEALS.filter((d) => d.cat === c.id).length})`,
    })),
  );
  chips.innerHTML = all
    .map(
      (c) =>
        `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${c.label}</button>`,
    )
    .join('');
  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.cat = btn.dataset.cat;
    render();
  });
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (pctOff(d) < state.minDiscount) return false;
    if (q && !(d.name + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a),
    savings: (a, b) => saved(b) - saved(a),
    'price-asc': (a, b) => a.sale - b.sale,
    'price-desc': (a, b) => b.sale - a.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return [...list].sort(by[state.sort]);
}

function render() {
  // Category chips pressed state
  document.querySelectorAll('.chip').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat));
  });
  const list = applyFilters();
  grid.innerHTML = list.map(cardHTML).join('');
  empty.hidden = list.length > 0;
  resultLine.innerHTML =
    list.length === DEALS.length
      ? `Showing <b>all ${DEALS.length} deals</b>, best discount first.`
      : `Showing <b>${list.length} of ${DEALS.length} deals</b>${state.q ? ` for “${state.q}”` : ''}.`;
}

function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.slug === m[1]);
    if (deal) {
      detail.innerHTML = detailHTML(deal);
      detail.hidden = false;
      grid.hidden = true;
      empty.hidden = true;
      resultLine.textContent = '';
      $('back-btn').addEventListener('click', () => {
        location.hash = '#/';
      });
      window.scrollTo(0, 0);
      document.title = `${deal.name} — ${money(deal.sale)} at ${deal.store} | DealHound`;
      return;
    }
  }
  detail.hidden = true;
  grid.hidden = false;
  document.title = 'DealHound — Black Friday Deal Finder 2026';
  render();
}

$('q').addEventListener('input', (e) => {
  state.q = e.target.value;
  render();
});
$('store').addEventListener('change', (e) => {
  state.store = e.target.value;
  render();
});
$('min-discount').addEventListener('change', (e) => {
  state.minDiscount = Number(e.target.value);
  render();
});
$('sort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  render();
});
window.addEventListener('hashchange', route);

$('checked-date').textContent = CHECKED;
renderStats();
buildChips();
route();
