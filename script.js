// All page data lives in one object. Every change calls render().
const state = { records: [], search: "", category: "all", sort: "none", favs: new Set() };
const $ = (sel) => document.querySelector(sel);

// localStorage helpers with try/catch so a blocked storage does not crash the page
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } };

// Escape text so a user-added name cannot inject HTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => (n === undefined || n === null ? "n/a" : Number(n).toLocaleString("en-US"));

// 1. Filter by search text AND district (both must match)
const matches = ({ name, district }) => {
  const text = `${name} ${district}`.toLowerCase();
  return text.includes(state.search.toLowerCase()) && (state.category === "all" || district === state.category);
};

// 2. Sort by beds. filter() made a new array, so sort() does not change state.records.
const sortRecords = (list) => {
  if (state.sort === "asc") return list.sort((a, b) => a.beds - b.beds);
  if (state.sort === "desc") return list.sort((a, b) => b.beds - a.beds);
  return list;
};
const getVisible = () => sortRecords(state.records.filter(matches));

// 3. Card made with a template literal (destructuring in the parameter)
const cardHTML = ({ id, name, district, beds, nurses, doctors, outpatients, inpatients }) => {
  const saved = state.favs.has(id);
  return `<article class="card">
    <p class="tag">${esc(district)}</p>
    <h3>${esc(name)}</h3>
    <p class="beds">${num(beds)} beds</p>
    <dl><dt>Nurses: </dt><dd>${num(nurses)}</dd><br>
    <dt>Doctors (full-time equivalent): </dt><dd>${doctors === undefined ? "n/a" : Math.round(doctors * 10) / 10}</dd><br>
    <dt>Outpatients a year: </dt><dd>${num(outpatients)}</dd><br>
    <dt>Inpatients a year: </dt><dd>${num(inpatients)}</dd></dl>
    <button class="fav" data-id="${id}" aria-pressed="${saved}">${saved ? "Saved" : "Save"}</button>
  </article>`;
};

// 4. Summary computed with reduce
const renderSummary = (list) => {
  const total = list.reduce((sum, r) => sum + r.beds, 0);
  const avg = list.length ? Math.round(total / list.length) : 0;
  const nurses = list.reduce((sum, r) => sum + r.nurses, 0);
  $("#summary").innerHTML = `<span><strong>${list.length}</strong> of ${state.records.length} hospitals shown</span>
    <span><strong>${num(total)}</strong> beds in total</span><span><strong>${avg}</strong> beds on average</span>
    <span><strong>${total && nurses ? (total / nurses).toFixed(1) : 0}</strong> beds per nurse</span>`;
};

function render() {
  const list = getVisible();
  $("#cards").innerHTML = list.map(cardHTML).join("");
  renderSummary(list);
  const msg = $("#message");
  msg.hidden = list.length > 0;
  if (!list.length) msg.textContent = "No hospital matches. Clear the search or choose All districts.";
}

const fillCategories = () => {
  const districts = [...new Set(state.records.map((r) => r.district))];
  $("#category").innerHTML = `<option value="all">All districts</option>` + districts.map((d) => `<option>${esc(d)}</option>`).join("");
};

// Form validation: returns an object of errors; an empty object means valid
const validate = ({ name, district, beds, nurses }) => {
  const errors = {};
  if (name.trim().length < 3) errors.name = "Enter a name of at least 3 characters.";
  if (!district) errors.district = "Choose a district.";
  if (!Number.isInteger(+beds) || +beds < 1 || +beds > 2000) errors.beds = "Beds must be a whole number from 1 to 2000.";
  if (!Number.isInteger(+nurses) || +nurses < 0 || +nurses > 2000) errors.nurses = "Nurses must be a whole number from 0 to 2000.";
  return errors;
};

function handleSubmit(e) {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  const errors = validate(values);
  ["name", "district", "beds", "nurses"].forEach((f) => { $(`#e-${f}`).textContent = errors[f] ?? ""; });
  if (Object.keys(errors).length) return;
  const record = { id: `u${Date.now()}`, name: values.name.trim(), district: values.district, beds: +values.beds, nurses: +values.nurses };
  state.records.push(record);
  write("added", read("added", []).concat(record));
  fillCategories();
  e.target.reset();
  render();
}

// Event delegation: ONE listener on the container handles every Save button
function handleCardClick(e) {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const raw = btn.dataset.id;
  const id = /^\d+$/.test(raw) ? Number(raw) : raw;
  state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
  write("favs", [...state.favs]);
  render();
}

async function init() {
  state.favs = new Set(read("favs", []));
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.records = [...(await res.json()), ...read("added", [])];
  } catch (err) {
    const msg = $("#message");
    msg.hidden = false;
    msg.textContent = "Could not load hospital data. Check your connection and refresh the page.";
    return;
  }
  fillCategories();
  render();
}

$("#search").addEventListener("input", (e) => { state.search = e.target.value; render(); });
$("#category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("#cards").addEventListener("click", handleCardClick);
$("#report-form").addEventListener("submit", handleSubmit);
init();
