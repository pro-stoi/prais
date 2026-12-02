/* ================== НАСТРОЙКИ ПО УМОЛЧАНИЮ ================== */
const GH_DEFAULT_REPO = "pro-stoi/prais";
const GH_DEFAULT_BRANCH = "main";
const GH_FILE_PATH      = "data/prices.json";
const AUTOSAVE_DEBOUNCE_MS = 2000; 

/* ================== КОНСТАНТЫ ХРАНИЛИЩА ================== */
const LS_PRICES_CACHE = "elcalc.prices.cache.v4";
const LS_CART         = "elcalc.cart.v1";
const LS_GH           = "elcalc.github.settings.v1";
const LS_OPEN_GROUPS  = "elcalc.groups.open.v1";

/* ================== ХРАНИЛИЩЕ ================== */
function loadGithubSettings(){
  try{ return JSON.parse(localStorage.getItem(LS_GH) || "{}"); }catch(e){ return {}; }
}
function saveGithubSettings(s){ localStorage.setItem(LS_GH, JSON.stringify(s)); }

function applyPriceMap(map) {
  // Теперь prices.json это массив групп, поэтому эта функция просто возвращает его
  return map;
}

function loadPricesFromCache(){
  try{
    const raw = localStorage.getItem(LS_PRICES_CACHE);
    if(!raw) return [];
    return JSON.parse(raw);
  }catch(e){ return []; }
}
function savePricesToCache(){
  localStorage.setItem(LS_PRICES_CACHE, JSON.stringify(PRICES));
}

function loadCart(){
  try{ return JSON.parse(localStorage.getItem(LS_CART) || "{}"); }catch(e){ return {}; }
}
function saveCart(){ localStorage.setItem(LS_CART, JSON.stringify(CART)); }
function loadOpenGroups(){
  try{ return new Set(JSON.parse(localStorage.getItem(LS_OPEN_GROUPS) || "[]")); }
  catch(e){ return new Set(); }
}
function saveOpenGroups(){ localStorage.setItem(LS_OPEN_GROUPS, JSON.stringify([...OPEN_GROUPS])); }

/* ================== СОСТОЯНИЕ ================== */
let PRICES = loadPricesFromCache();
let CART   = loadCart();
let showPrices = true;
let filter = "";
let OPEN_GROUPS = loadOpenGroups();

/* ================== DOM ================== */
const $ = sel => document.querySelector(sel);
const priceListEl = $("#priceList");
const cartEl = $("#cart");
const totalEl = $("#total");

function fmt(n){ return new Intl.NumberFormat("ru-RU").format(Math.round(n)); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 1800);
}

/* ================== АВТОСОХРАНЕНИЕ В GITHUB ================== */
let saveTimer = null;
let saveState = "idle";
let lastSavedJson = "";

function setSaveState(state, text){
  saveState = state;
  let el = document.getElementById("autosaveNote");
  if(!el){
    el = document.createElement("div");
    el.id = "autosaveNote";
    el.className = "save-state";
    document.querySelector("header .sub").after(el);
  }
  el.textContent = text || "";
  el.className = "save-state" + (state === "ok" ? " ok" : state === "err" ? " err" : "");
}

function scheduleGithubSave(){
  const conf = getGhConf();
  if(!conf.repo || !conf.token){
    setSaveState("idle", "Локально (доступ к GitHub не настроен)");
    return;
  }
  setSaveState("pending", "Есть изменения…");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { flushGithubSave(); }, AUTOSAVE_DEBOUNCE_MS);
}

async function flushGithubSave(){
  const conf = getGhConf();
  if(!conf.repo || !conf.token) return;

  const json = JSON.stringify(PRICES, null, 2);
  if(json === lastSavedJson){
    setSaveState("ok", "Сохранено в GitHub ✓");
    return;
  }

  setSaveState("pending", "Сохраняю в GitHub…");
  try{
    let sha = null;
    try{
      // Всегда получаем самый свежий SHA прямо перед записью
      const cur = await ghGetFile(conf);
      sha = cur ? cur.sha : null;
    }catch(e){
      console.log("Файл не найден или ошибка чтения, создаем новый.");
    }

    await ghPutFile(conf, json, sha);
    lastSavedJson = json;
    setSaveState("ok", "Сохранено в GitHub ✓ (" + new Date().toLocaleTimeString("ru-RU") + ")");
  }catch(e){
    console.error("GitHub save error:", e);
    setSaveState("err", "Не сохранено: " + e.message);
  }
}

/* ================== GITHUB API ================== */
function getGhConf(){
  const s = loadGithubSettings();
  return {
    repo:   s.repo   || GH_DEFAULT_REPO,
    branch: s.branch || GH_DEFAULT_BRANCH,
    token:  s.token  || ""
  };
}
function ghHeaders(token){
  return {
    "Authorization": `Bearer ${token}`,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };
}
function b64EncodeUtf8(str){ return btoa(unescape(encodeURIComponent(str))); }
function b64DecodeUtf8(b64){ return decodeURIComponent(escape(atob(b64.replace(/\s/g, "")))); }

async function ghGetFile(conf){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}?ref=${encodeURIComponent(conf.branch)}`;
  const res = await fetch(url, {headers: ghHeaders(conf.token)});
  if(res.status === 404) return null;
  if(!res.ok) throw new Error(`GET ${res.status}`);
  const data = await res.json();
  return { content: b64DecodeUtf8(data.content), sha: data.sha };
}
async function ghPutFile(conf, contentStr, sha){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}`;
  const body = {
    message: `Update prices ${new Date().toISOString()}`,
    content: b64EncodeUtf8(contentStr),
    branch: conf.branch
  };
  if(sha) body.sha = sha;
  const res = await fetch(url, {
    method: "PUT",
    headers: {...ghHeaders(conf.token), "Content-Type": "application/json"},
    body: JSON.stringify(body)
  });
  if(!res.ok){
    const t = await res.text();
    throw new Error(`PUT ${res.status}: ${t}`);
  }
  return res.json();
}

async function loadPricesFromGithub(){
  const conf = getGhConf();
  if(!conf.repo){ return; }
  try{
    // Загружаем напрямую из raw, чтобы не зависеть от кэша GitHub Pages
    // Добавляем случайный параметр t=..., чтобы браузер не брал файл из своего кэша
    const url = `https://raw.githubusercontent.com/${conf.repo}/${encodeURIComponent(conf.branch)}/${GH_FILE_PATH}?t=${Date.now()}`;
    const res = await fetch(url, {cache:"no-store"});
    
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    
    const data = await res.json();
    
    // Проверка, что данные не пустые
    if (data && data.length > 0) {
      PRICES = data;
      savePricesToCache();
      lastSavedJson = JSON.stringify(PRICES, null, 2);
      
      renderPrices(); renderCart();
      setSaveState("ok", "Цены загружены из GitHub ✓");
    } else {
      console.warn("Файл на GitHub пуст, используем локальный кэш.");
    }
  }catch(e){
    console.warn(e);
    if(!PRICES.length) {
      setSaveState("err", "Не удалось загрузить прайс. Проверьте интернет.");
    }
  }
}

/* ================== РЕНДЕР ПРАЙСА ================== */
function renderPrices(){
  if(!PRICES.length) {
    priceListEl.innerHTML = `<div class="empty">Загрузка прайса…</div>`;
    return;
  }
  
  const q = filter.trim().toLowerCase();
  let html = "";
  PRICES.forEach((g) => {
    const items = g.items.filter(it => !q || it.name.toLowerCase().includes(q));
    if(!items.length) return;
    const groupKey = g.group;
    const open = q ? true : OPEN_GROUPS.has(groupKey);
    html += `
      <details class="group" data-group="${escapeAttr(groupKey)}" ${open ? "open" : ""}>
        <summary>${escapeHtml(groupKey)} <span class="badge">${items.length}</span></summary>
        <div class="body">
          ${items.map(it => renderPriceRow(it)).join("")}
        </div>
      </details>`;
  });
  priceListEl.innerHTML = html || `<div class="empty">Ничего не найдено</div>`;
  bindPriceRows();
  bindGroupToggles();
}

function renderPriceRow(it){
  const c = CART[it.id] || {};
  const qty = c.qty ?? 0;
  const len = c.len ?? "";
  const isLine = (it.unit === "пог. м" || it.unit === "м²");
  const canAdd = qty > 0 && (!isLine || (len !== "" && +len > 0));
  return `
    <div class="row" data-id="${it.id}">
      <div class="name">${escapeHtml(it.name)} <span class="badge">${it.unit}</span></div>
      <div><label>Кол-во</label><input type="number" min="0" step="1" class="qty" value="${qty}"></div>
      <div><label>${isLine ? "Длина" : "—"}</label><input type="number" min="0" step="0.1" class="len" value="${len}" ${isLine ? "" : "disabled"}></div>
      <div><label>Цена, ₽</label><input type="number" min="0" step="1" class="price price-edit" value="${it.price}"></div>
      <div><button class="primary add" title="Учесть в смете" ${canAdd ? "" : "disabled"}>+</button></div>
    </div>`;
}

function bindGroupToggles(){
  priceListEl.querySelectorAll("details.group").forEach(d => {
    d.addEventListener("toggle", () => {
      const key = d.dataset.group;
      if(d.open) OPEN_GROUPS.add(key); else OPEN_GROUPS.delete(key);
      saveOpenGroups();
    });
  });
}

function bindPriceRows(){
  priceListEl.querySelectorAll(".row").forEach(row => {
    const id = row.dataset.id;
    const it = findItem(id);
    if (!it) return;
    
    const qtyI = row.querySelector(".qty");
    const lenI = row.querySelector(".len");
    const priceI = row.querySelector(".price");
    const addB = row.querySelector(".add");
    const isLine = (it.unit === "пог. м" || it.unit === "м²");

    const refreshAdd = () => {
      const q = +qtyI.value || 0;
      const l = lenI.value === "" ? 0 : +lenI.value;
      addB.disabled = !(q > 0 && (!isLine || l > 0));
    };

    qtyI.addEventListener("input", () => {
      CART[id] = {...(CART[id]||{}), qty: +qtyI.value || 0};
      if(!CART[id].qty) delete CART[id].qty;
      saveCart(); refreshAdd(); renderCart();
    });
    if(isLine){
      lenI.addEventListener("input", () => {
        CART[id] = {...(CART[id]||{}), len: lenI.value === "" ? undefined : +lenI.value};
        if(CART[id].len === undefined) delete CART[id].len;
        saveCart(); refreshAdd(); renderCart();
      });
    }
    priceI.addEventListener("input", () => {
      it.price = +priceI.value || 0;
      savePricesToCache();
      scheduleGithubSave();
      renderCart();
    });
    addB.addEventListener("click", () => { toast("Позиция учтена"); renderCart(); });
    refreshAdd();
  });
}

function findItem(id){
  for(const g of PRICES) for(const it of g.items) if(it.id === id) return it;
  return null;
}

/* ================== РЕНДЕР СМЕТЫ ================== */
function calcLine(it){
  const c = CART[it.id] || {};
  const qty = +c.qty || 0;
  if(qty <= 0) return 0;
  const isLine = (it.unit === "пог. м" || it.unit === "м²");
  const len = isLine ? (+c.len || 0) : 1;
  if(isLine && len <= 0) return 0;
  return qty * len * it.price;
}
function renderCart(){
  const lines = [];
  let total = 0;
  PRICES.forEach(g => g.items.forEach(it => {
    const sum = calcLine(it);
    if(sum > 0){
      const c = CART[it.id];
      const isLine = (it.unit === "пог. м" || it.unit === "м²");
      const qty = c.qty;
      const len = isLine ? c.len : null;
      const qtyText = isLine ? `${qty} × ${len} ${it.unit}` : `${qty} ${it.unit}`;
      lines.push({it, sum, qtyText});
      total += sum;
    }
  }));
  if(!lines.length){
    cartEl.innerHTML = `<div class="empty">Смета пуста.</div>`;
  }else{
    cartEl.innerHTML = lines.map(({it, sum, qtyText}) => `
      <div class="cart-line">
        <div>
          <div>${escapeHtml(it.name)}</div>
          <div class="qty">${qtyText} × ${fmt(it.price)} ₽</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="price">${fmt(sum)} ₽</span>
          <button title="Удалить" data-remove="${it.id}">×</button>
        </div>
      </div>`).join("");
    cartEl.querySelectorAll("[data-remove]").forEach(b => {
      b.addEventListener("click", () => {
        const id = b.dataset.remove;
        if(CART[id]){ delete CART[id].qty; delete CART[id].len; if(!Object.keys(CART[id]).length) delete CART[id]; }
        saveCart(); renderPrices(); renderCart();
      });
    });
  }
  totalEl.textContent = fmt(total) + " ₽";
}

/* ================== ТУЛБАР ================== */
$("#search").addEventListener("input", e => { filter = e.target.value; renderPrices(); });
$("#btnTogglePrices").addEventListener("click", () => {
  showPrices = !showPrices;
  priceListEl.querySelectorAll(".price").forEach(el => el.style.visibility = showPrices ? "visible" : "hidden");
});
$("#btnClearCart").addEventListener("click", () => {
  if(!confirm("Очистить смету?")) return;
  CART = {}; saveCart(); renderPrices(); renderCart();
  toast("Смета очищена");
});
$("#btnCopy").addEventListener("click", async () => {
  const text = buildText();
  try{ await navigator.clipboard.writeText(text); toast("Смета скопирована"); }
  catch(e){ toast("Ошибка копирования"); }
});
$("#btnPrint").addEventListener("click", () => {
  const w = window.open("", "_blank");
  w.document.write(`<pre style="font:14px/1.5 monospace;white-space:pre-wrap">${escapeHtml(buildText())}</pre>`);
  w.document.close(); w.focus(); w.print();
});
function buildText(){
  const lines = ["СМЕТА НА ЭЛЕКТРОМОНТАЖНЫЕ РАБОТЫ", "=".repeat(50)];
  let total = 0;
  PRICES.forEach(g => g.items.forEach(it => {
    const sum = calcLine(it);
    if(sum > 0){
      const c = CART[it.id];
      const isLine = (it.unit === "пог. м" || it.unit === "м²");
      const qty = isLine ? `${c.qty} × ${c.len} ${it.unit}` : `${c.qty} ${it.unit}`;
      lines.push(it.name);
      lines.push(`   ${qty} × ${fmt(it.price)} ₽ = ${fmt(sum)} ₽`);
      total += sum;
    }
  }));
  lines.push("-".repeat(50));
  lines.push(`ИТОГО: ${fmt(total)} ₽`);
  return lines.join("\n");
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(s){ return String(s).replace(/"/g, "&quot;"); }

/* ================== GITHUB UI ================== */
function fillGhInputs(){
  const s = getGhConf();
  $("#ghRepo").value   = s.repo   || "";
  $("#ghBranch").value = s.branch || "main";
  $("#ghToken").value  = s.token  || "";
  if(s.repo) setSaveState("idle", s.repo + " @ " + s.branch);
  else setSaveState("idle", "Локально (нет доступа)");
}
$("#btnSaveGhSettings").addEventListener("click", () => {
  const repo = $("#ghRepo").value.trim();
  const branch = ($("#ghBranch").value.trim() || "main");
  const token = $("#ghToken").value.trim();
  if(!repo.includes("/")){ alert("Формат: owner/repo"); return; }
  saveGithubSettings({repo, branch, token});
  setSaveState("ok", "Доступ сохранён.");
  loadPricesFromGithub().then(() => scheduleGithubSave());
  toast("Доступ сохранён");
});

/* ================== СТАРТ ================== */
fillGhInputs();
renderPrices();
renderCart();

// Пытаемся загрузить данные при старте
(async () => {
  const conf = getGhConf();
  if(conf.repo){
    await loadPricesFromGithub();
  } else {
    // Пробуем загрузить напрямую из файла, если репозиторий не указан
    try {
      const res = await fetch(`${GH_FILE_PATH}?t=${Date.now()}`, {cache:"no-store"});
      if(res.ok){
        PRICES = await res.json();
        savePricesToCache();
        renderPrices(); renderCart();
      }
    } catch(e) {}
  }
})();
