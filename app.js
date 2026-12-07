/* ================== НАСТРОЙКИ ================== */
const GH_DEFAULT_REPO   = "pro-stoi/prais";
const GH_DEFAULT_BRANCH = "main";
const GH_FILE_PATH      = "data/prices.json";
const AUTOSAVE_DEBOUNCE_MS = 2000;

/* ================== КЛЮЧИ ХРАНИЛИЩА ================== */
const LS_PRICES_CACHE = "elcalc.prices.cache.v7"; // v7 — чтобы не подхватить битый старый кэш
const LS_CART         = "elcalc.cart.v2";
const LS_GH           = "elcalc.github.settings.v1";
const LS_OPEN_GROUPS  = "elcalc.groups.open.v1";

/* ================== ХРАНИЛИЩЕ ================== */
const readJSON = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
const loadGithubSettings = () => readJSON(LS_GH, {});
const saveGithubSettings = s => localStorage.setItem(LS_GH, JSON.stringify(s));
const loadPricesFromCache = () => normalizePrices(readJSON(LS_PRICES_CACHE, []));
const savePricesToCache  = () => localStorage.setItem(LS_PRICES_CACHE, JSON.stringify(PRICES));
const loadCart           = () => readJSON(LS_CART, {});
const saveCart           = () => localStorage.setItem(LS_CART, JSON.stringify(CART));
const loadOpenGroups     = () => new Set(readJSON(LS_OPEN_GROUPS, []));
const saveOpenGroups     = () => localStorage.setItem(LS_OPEN_GROUPS, JSON.stringify([...OPEN_GROUPS]));

/* ================== СОСТОЯНИЕ ================== */
let PRICES = loadPricesFromCache();
let CART   = loadCart();
let showPrices = true;
let filter = "";
let OPEN_GROUPS = loadOpenGroups();

/* ================== DOM ================== */
const $ = sel => document.querySelector(sel);
const priceListEl = $("#priceList");
const cartEl      = $("#cart");
const totalEl     = $("#total");
const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };

const fmt = n => new Intl.NumberFormat("ru-RU").format(Math.round(Number(n) || 0));
const fmtQty = n => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(Number(n) || 0);

function toast(msg){
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ================== ЕДИНИЦЫ ИЗМЕРЕНИЯ / ШАГ ================== */
/* Штучные позиции: шаг 1, только целые. Метры/м²: шаг 0.1 */
const COUNT_WORDS = ["шт","точк","компл","розетк","выключат","щит","автомат","прибор","рамк","клавиш","пост","ед","pcs","pc"];
function isCountUnit(unit){
  const u = String(unit || "").toLowerCase().replace(/[\s.]/g, "");
  return COUNT_WORDS.some(w => u.startsWith(w));
}
function isAreaUnit(unit){
  const u = String(unit || "").toLowerCase();
  return u.includes("м²") || u.includes("м2") || u.includes("кв");
}
function isLinearUnit(unit){
  const u = String(unit || "").toLowerCase();
  return !isCountUnit(unit) && (u.includes("м") || u.includes("m"));
}
const stepFor = unit => isCountUnit(unit) ? "1" : "0.1";
const modeFor = unit => isCountUnit(unit) ? "numeric" : "decimal";

function normalizeQty(val, unit){
  let v = parseFloat(String(val).replace(",", "."));
  if (!isFinite(v) || v <= 0) return 0;
  if (isCountUnit(unit)) return Math.round(v);         // 0.1 розетки невозможно
  return Math.round(v * 10) / 10;                      // 2.5 м / 3.4 м²
}

/* ================== НОРМАЛИЗАЦИЯ ПРАЙСА ================== */
function normalizePrices(data){
  if (!Array.isArray(data)) return [];
  const out = [], used = new Set();
  data.forEach((g, gi) => {
    if (!g || !Array.isArray(g.items)) return;
    const items = [];
    g.items.forEach((it, ii) => {
      if (!it || typeof it !== "object") return;      // null / мусор — выкидываем
      const name = String(it.name ?? "").trim();
      if (!name) return;
      let id = String(it.id ?? `g${gi}i${ii}`);
      while (used.has(id)) id += "_";
      used.add(id);
      items.push({ id, name, unit: String(it.unit ?? "шт").trim() || "шт", price: Number(it.price) || 0 });
    });
    if (items.length) out.push({ group: String(g.group ?? `Группа ${gi + 1}`), items });
  });
  return out;
}
function findItem(id){
  for (const g of PRICES) for (const it of g.items) if (it.id === id) return it;
  return null;
}
function pruneCart(){
  let changed = false;
  for (const id of Object.keys(CART)) {
    const it = findItem(id);
    const q = it ? normalizeQty(CART[id]?.qty, it.unit) : 0;
    if (!it || q <= 0) { delete CART[id]; changed = true; }
    else if (CART[id].qty !== q || CART[id].len !== undefined) { CART[id] = { qty: q }; changed = true; }
  }
  if (changed) saveCart();
}

/* ================== АВТОСОХРАНЕНИЕ В GITHUB ================== */
let saveTimer = null, lastSavedJson = "";
function setSaveState(state, text){
  const el = document.getElementById("autosaveNote");
  if (!el) return;
  el.textContent = text || "";
  el.className = "save-state " + (state === "ok" ? "ok" : state === "err" ? "err" : "");
}
function scheduleGithubSave(){
  const conf = getGhConf();
  if (!conf.repo || !conf.token) { setSaveState("idle", "Локально (доступ к GitHub не настроен)"); return; }
  setSaveState("pending", "Есть несохранённые изменения. Нажмите «Сохранить цены».");
}
async function flushGithubSave(){
  const conf = getGhConf();
  if (!conf.repo || !conf.token) return;
  const json = JSON.stringify(PRICES, null, 2);
  if (json === lastSavedJson) { setSaveState("ok", "Сохранено в GitHub ✓"); return; }
  setSaveState("pending", "Сохраняю в GitHub…");
  try {
    let sha = null;
    try { const cur = await ghGetFile(conf); sha = cur ? cur.sha : null; } catch(e){}
    await ghPutFile(conf, json, sha);
    lastSavedJson = json;
    setSaveState("ok", "Сохранено в GitHub ✓ (" + new Date().toLocaleTimeString("ru-RU") + ")");
  } catch(e){
    console.error("GitHub save error:", e);
    setSaveState("err", "Не сохранено: " + e.message);
  }
}

/* ================== GITHUB API ================== */
function getGhConf(){
  const s = loadGithubSettings();
  return {
    repo:   (s.repo   || GH_DEFAULT_REPO).trim(),
    branch: (s.branch || GH_DEFAULT_BRANCH).trim(),
    token:  (s.token  || "").trim()
  };
}
function ghHeaders(token){
  const h = { "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  if (token) h["Authorization"] = "Bearer " + token;
  return h;
}
const b64EncodeUtf8 = str => btoa(String.fromCharCode(...new TextEncoder().encode(str)));
const b64DecodeUtf8 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));

async function ghGetFile(conf){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}?ref=${encodeURIComponent(conf.branch)}`;
  const res = await fetch(url, { headers: ghHeaders(conf.token) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET ${res.status}`);
  const data = await res.json();
  return { content: b64DecodeUtf8(data.content), sha: data.sha };
}
async function ghPutFile(conf, contentStr, sha){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}`;
  const body = { message: `Update prices ${new Date().toISOString()}`, content: b64EncodeUtf8(contentStr), branch: conf.branch };
  if (sha) body.sha = sha;
  const res = await fetch(url, {
    method: "PUT",
    headers: { ...ghHeaders(conf.token), "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`PUT ${res.status}: ${await res.text()}`);
  return res.json();
}
async function loadPricesFromGithub(){
  const conf = getGhConf();
  if (!conf.repo) return false;
  try {
    const url = `https://raw.githubusercontent.com/${conf.repo}/${encodeURIComponent(conf.branch)}/${GH_FILE_PATH}?t=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = normalizePrices(await res.json());
    if (!data.length) throw new Error("пустой прайс");
    PRICES = data;
    savePricesToCache();
    lastSavedJson = JSON.stringify(PRICES, null, 2);
    pruneCart(); renderPrices(); renderCart();
    setSaveState("ok", "Цены загружены из GitHub ✓");
    return true;
  } catch(e){
    console.warn("Не удалось загрузить прайс из GitHub:", e);
    setSaveState("err", "Прайс из GitHub не загружен: " + e.message);
    return false;
  }
}

/* ================== РЕНДЕР ПРАЙСА ================== */
function renderPrices(){
  if (!priceListEl) return;
  if (!PRICES.length) { priceListEl.innerHTML = `<div class="empty">Загрузка прайса…</div>`; return; }
  const q = filter.trim().toLowerCase();
  let html = "";
  PRICES.forEach(g => {
    const items = g.items.filter(it => it && (!q || it.name.toLowerCase().includes(q)));
    if (!items.length) return;
    const open = q ? true : OPEN_GROUPS.has(g.group);
    html += `<details class="group" data-group="${escapeAttr(g.group)}" ${open ? "open" : ""}>
      <summary>${escapeHtml(g.group)} <span class="badge">${items.length}</span></summary>
      <div class="body">${items.map(renderPriceRow).join("")}</div>
    </details>`;
  });
  priceListEl.innerHTML = html || `<div class="empty">Ничего не найдено</div>`;
  bindPriceRows();
  bindGroupToggles();
  applyPriceVisibility();
}
function renderPriceRow(it){
  const qty = CART[it.id]?.qty ?? "";
  const count = isCountUnit(it.unit);
  return `
  <div class="row" data-id="${escapeAttr(it.id)}">
    <div class="name">${escapeHtml(it.name)}</div>
    <div>
      <label>Кол-во</label>
      <input type="number" class="qty" min="0" step="${stepFor(it.unit)}"
             inputmode="${modeFor(it.unit)}" value="${qty}" placeholder="0"
             title="${count ? "Только целые (шт/точки)" : "Можно дробные: 0.1"}"
             onfocus="this.select()">
    </div>
    <div>
      <label>Ед.</label>
      <input type="text" value="${escapeAttr(it.unit)}" disabled
             style="background:#f5f6f8;text-align:center;color:#6b7280;border-color:transparent;font-weight:600">
    </div>
    <div>
      <label>Цена, ₽</label>
      <input type="number" min="0" step="1" class="price price-edit" value="${it.price}" onfocus="this.select()">
    </div>
    <div><button class="primary add" title="Добавить в смету">+</button></div>
  </div>`;
}
function bindGroupToggles(){
  priceListEl.querySelectorAll("details.group").forEach(d => {
    d.addEventListener("toggle", () => {
      d.open ? OPEN_GROUPS.add(d.dataset.group) : OPEN_GROUPS.delete(d.dataset.group);
      saveOpenGroups();
    });
  });
}
function setQty(it, value){
  const q = normalizeQty(value, it.unit);
  if (q > 0) CART[it.id] = { qty: q }; else delete CART[it.id];
  saveCart(); renderCart();
  return q;
}
function bindPriceRows(){
  priceListEl.querySelectorAll(".row").forEach(row => {
    const it = findItem(row.dataset.id);
    if (!it) return;
    const qtyI = row.querySelector(".qty");
    const priceI = row.querySelector(".price");
    const addB = row.querySelector(".add");

    qtyI.addEventListener("input", () => setQty(it, qtyI.value));
    // при уходе с поля показываем уже округлённое значение (1 розетка, а не 0.1)
    qtyI.addEventListener("change", () => { qtyI.value = CART[it.id]?.qty ?? ""; });
    if (isCountUnit(it.unit)) {
      qtyI.addEventListener("keydown", e => { if ([".", ",", "e", "E"].includes(e.key)) e.preventDefault(); });
    }
       priceI.addEventListener("input", () => {
      it.price = Math.max(0, parseFloat(String(priceI.value).replace(",", ".")) || 0);
      savePricesToCache(); 
      setSaveState("idle", "Есть несохранённые изменения (изменена цена).");
      renderCart();
    });
    addB.addEventListener("click", () => {
      const q = setQty(it, (CART[it.id]?.qty || 0) + 1);
      qtyI.value = q;
      toast(`${it.name}: ${fmtQty(q)} ${it.unit}`);
    });
  });
}
function applyPriceVisibility(){
  priceListEl.querySelectorAll(".price").forEach(el => el.style.visibility = showPrices ? "visible" : "hidden");
}

/* ================== РЕНДЕР СМЕТЫ ================== */
function calcLine(it){
  if (!it) return 0;
  const qty = normalizeQty(CART[it.id]?.qty, it.unit);
  return qty > 0 ? qty * (Number(it.price) || 0) : 0;
}
function collectLines(){
  const lines = []; let total = 0;
  // идём ОТ КОРЗИНЫ, а не от прайса — битые/удалённые позиции просто игнорируются
  for (const id of Object.keys(CART)) {
    const it = findItem(id);
    if (!it) continue;
    const qty = normalizeQty(CART[id]?.qty, it.unit);
    if (qty <= 0) continue;
    const sum = qty * (Number(it.price) || 0);
    lines.push({ it, qty, sum, qtyText: `${fmtQty(qty)} ${it.unit}` });
    total += sum;
  }
  return { lines, total };
}
function renderCart(){
  if (!cartEl || !totalEl) return;
  const { lines, total } = collectLines();
  if (!lines.length) {
    cartEl.innerHTML = `<div class="empty">Смета пуста.</div>`;
  } else {
    cartEl.innerHTML = lines.map(({ it, sum, qtyText }) => `
      <div class="cart-line">
        <div>
          <div>${escapeHtml(it.name)}</div>
          <div class="qty">${escapeHtml(qtyText)} × ${fmt(it.price)} ₽</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="price">${fmt(sum)} ₽</span>
          <button title="Удалить" data-remove="${escapeAttr(it.id)}">×</button>
        </div>
      </div>`).join("");
    cartEl.querySelectorAll("[data-remove]").forEach(b => {
      b.addEventListener("click", () => {
        delete CART[b.dataset.remove];
        saveCart(); renderPrices(); renderCart();
      });
    });
  }
  totalEl.textContent = fmt(total) + " ₽";
}

/* ================== ТУЛБАР ================== */
on("#search", "input", e => { filter = e.target.value; renderPrices(); });
on("#btnTogglePrices", "click", () => { showPrices = !showPrices; applyPriceVisibility(); });
on("#btnClearCart", "click", () => {
  if (!confirm("Очистить смету?")) return;
  CART = {}; saveCart(); renderPrices(); renderCart(); toast("Смета очищена");
});
on("#btnCopy", "click", async () => {
  try { await navigator.clipboard.writeText(buildText()); toast("Смета скопирована"); }
  catch { toast("Ошибка копирования"); }
});
on("#btnPrint", "click", () => {
  const w = window.open("", "_blank");
  if (!w) { toast("Разрешите всплывающие окна"); return; }
  w.document.write(`<pre style="font:14px/1.5 monospace;white-space:pre-wrap">${escapeHtml(buildText())}</pre>`);
  w.document.close(); w.focus(); w.print();
});
on("#btnLoadPrices", "click", async () => {
  const ok = await loadPricesFromGithub();
  toast(ok ? "Цены загружены" : "Не удалось загрузить цены");
});

on("#btnSavePrices", "click", async () => {
  const btn = $("#btnSavePrices");
  if(btn) btn.disabled = true;
  await flushGithubSave();
  if(btn) btn.disabled = false;
});

function buildText(){
  const { lines, total } = collectLines();
  const out = ["СМЕТА НА ЭЛЕКТРОМОНТАЖНЫЕ РАБОТЫ", "=".repeat(50)];
  lines.forEach(({ it, sum, qtyText }) => {
    out.push(it.name, `${qtyText} × ${fmt(it.price)} ₽ = ${fmt(sum)} ₽`);
  });
  out.push("-".repeat(50), `ИТОГО: ${fmt(total)} ₽`);
  return out.join("\n");
}

/* ================== ЭКРАНИРОВАНИЕ ================== */
const HTML_MAP = { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" };
function escapeHtml(s){ return String(s ?? "").replace(/[&<>"']/g, c => HTML_MAP[c]); }
function escapeAttr(s){ return escapeHtml(s); }

/* ================== GITHUB UI ================== */
function fillGhInputs(){
  const s = getGhConf();
  const set = (sel, v) => { const el = $(sel); if (el) el.value = v; };
  set("#ghRepo", s.repo); set("#ghBranch", s.branch); set("#ghToken", s.token);
  setSaveState("idle", s.token ? `${s.repo} @ ${s.branch}` : "Локально (нет токена GitHub)");
}
on("#btnSaveGhSettings", "click", async () => {
  const repo   = ($("#ghRepo")?.value || "").trim();
  const branch = ($("#ghBranch")?.value || "").trim() || "main";
  const token  = ($("#ghToken")?.value || "").trim();
  if (!repo.includes("/")) { alert("Формат: owner/repo"); return; }
  saveGithubSettings({ repo, branch, token });
  setSaveState("ok", "Доступ сохранён.");
  toast("Доступ сохранён");
  await loadPricesFromGithub();
});

/* ================== СТАРТ ================== */
fillGhInputs();
pruneCart();
renderPrices();
renderCart();

(async () => {
  const ok = await loadPricesFromGithub();
  if (!ok && !PRICES.length) {
    try {
      const res = await fetch(`${GH_FILE_PATH}?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        PRICES = normalizePrices(await res.json());
        savePricesToCache(); pruneCart(); renderPrices(); renderCart();
      }
    } catch(e){ console.warn(e); }
  }
  if (!PRICES.length && priceListEl) priceListEl.innerHTML = `<div class="empty">Прайс не загружен. Проверьте ${GH_FILE_PATH} и настройки доступа.</div>`;
})();
