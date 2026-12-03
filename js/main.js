const STORAGE = {
  bookmarks: "lexicon_bookmarks",
  progress: "lexicon_progress"
};

const state = {
  regulations: [...REGULATIONS],
  selectedRegulationId: REGULATIONS[0].id,
  selectedGlossary: 0,
  glossaryQuery: "",
  era: "Semua",
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

function initNav() {
  const toggle = $(".nav-toggle");
  const nav = $(".main-nav");
  const header = $(".site-header");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
  const sections = [...$$("main section[id]")];
  const links = [...$$(".main-nav a")];
  const onScroll = () => {
    const y = window.scrollY + 120;
    let current = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= y) current = s.id;
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
    header.style.boxShadow = window.scrollY > 10 ? "0 4px 24px rgba(16,27,45,0.06)" : "none";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  const targets = $$(".category-card, .article-card, .feature-card, .panel, .timeline-item, .aside-card, .principle-list li");
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
}

function renderCategories() {
  $("#category-grid").innerHTML = CATEGORIES.map((c) => `
    <article class="category-card">
      <span class="cat-num">${c.num}</span>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="cat-meta">${c.count} · ${c.level}</div>
    </article>
  `).join("");
}

function renderArticles() {
  $("#article-grid").innerHTML = ARTICLES.map((a) => `
    <article class="article-card">
      <span class="article-tag">${a.tag}</span>
      <h3>${a.title}</h3>
      <p>${a.excerpt}</p>
      <div class="article-footer"><span>${a.date}</span><span>${a.read}</span></div>
    </article>
  `).join("");
}

function renderTimeline() {
  $("#timeline").innerHTML = TIMELINE.map((t) => `
    <div class="timeline-item">
      <span class="timeline-dot" aria-hidden="true"></span>
      <span class="timeline-year">${t.year}</span>
      <h4>${t.label}</h4>
      <p>${t.desc}</p>
    </div>
  `).join("");
}

function populateYearFilter() {
  const years = [...new Set(REGULATIONS.map((r) => r.year))].sort((a, b) => a - b);
  $("#reg-year").innerHTML = '<option value="">Semua Tahun</option>' + years.map((y) => `<option value="${y}">${y}</option>`).join("");
  const types = [...new Set(REGULATIONS.map((r) => r.type))];
  $("#reg-type").innerHTML = '<option value="">Semua Jenis</option>' + types.map((t) => `<option value="${t}">${t}</option>`).join("");
}

function renderEraFilter() {
  const eras = ["Semua", ...new Set(REGULATIONS.map((r) => r.era))];
  $("#era-filter").innerHTML = eras.map((e) => `<button type="button" class="era-chip ${state.era === e ? "active" : ""}" data-era="${e}">${e}</button>`).join("");
  $$("#era-filter [data-era]").forEach((btn) => btn.addEventListener("click", () => {
    state.era = btn.dataset.era;
    renderEraFilter();
    renderRegulations();
    renderDetail();
  }));
}

function filteredRegulations() {
  const q = $("#reg-search").value.trim().toLowerCase();
  const type = $("#reg-type").value;
  const year = $("#reg-year").value;
  return REGULATIONS.filter((r) => {
    const matchQ = !q || [r.number, r.title, r.subject, r.pasal, r.pasalTitle, r.era, r.status].join(" ").toLowerCase().includes(q);
    const matchType = !type || r.type === type;
    const matchYear = !year || String(r.year) === year;
    const matchEra = state.era === "Semua" || r.era === state.era;
    return matchQ && matchType && matchYear && matchEra;
  });
}

function renderRegulations() {
  const filtered = filteredRegulations();
  state.regulations = filtered;
  const body = $("#reg-body");
  const empty = $("#reg-empty");
  if (!filtered.length) {
    body.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  body.innerHTML = filtered.map((r) => `
    <tr>
      <td data-label="Peraturan">
        <span class="reg-name">${r.title}</span>
        <span class="reg-num">${r.number} · ${r.pasal}</span>
      </td>
      <td data-label="Jenis">${r.type}</td>
      <td data-label="Tahun">${r.year}</td>
      <td data-label="Status"><span class="badge ${r.statusClass}">${r.status}</span></td>
      <td data-label="Aksi"><button class="link-gold" data-id="${r.id}">Lihat Pasal</button></td>
    </tr>
  `).join("");
  body.querySelectorAll("[data-id]").forEach((btn) => btn.addEventListener("click", () => {
    state.selectedRegulationId = btn.dataset.id;
    renderDetail();
    document.getElementById("detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

function currentReg() {
  const list = state.regulations.length ? state.regulations : REGULATIONS;
  const idx = Math.max(0, list.findIndex((r) => r.id === state.selectedRegulationId));
  return { list, idx, reg: list[idx] || REGULATIONS[0] };
}

function renderBookmarks() {
  const bookmarks = loadSet(STORAGE.bookmarks);
  const items = REGULATIONS.filter((r) => bookmarks.has(r.id));
  $("#bookmark-list").innerHTML = items.length ? items.map((r) => `
    <li><button data-open="${r.id}">${r.number} — ${r.pasal}</button></li>
  `).join("") : '<li class="muted">Belum ada pasal tersimpan.</li>';
  $$("#bookmark-list [data-open]").forEach((btn) => btn.addEventListener("click", () => {
    state.selectedRegulationId = btn.dataset.open;
    if (!state.regulations.find((r) => r.id === btn.dataset.open)) {
      state.regulations = [...REGULATIONS];
      $("#reg-search").value = ""; $("#reg-type").value = ""; $("#reg-year").value = ""; state.era = "Semua";
      renderEraFilter(); renderRegulations();
    }
    renderDetail();
    document.getElementById("detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

function renderProgress() {
  const progress = loadSet(STORAGE.progress);
  const total = REGULATIONS.length;
  const done = [...progress].filter((id) => REGULATIONS.some((r) => r.id === id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $("#progress-count").textContent = `${done}/${total}`;
  $("#progress-bar").style.width = pct + "%";
  $("#progress-meta").textContent = `${pct}% selesai · ${done} dari ${total} pasal ditandai dipelajari.`;
}

function renderDetail() {
  const { list, idx, reg } = currentReg();
  state.selectedRegulationId = reg.id;
  $("#pasal-kicker").textContent = reg.number;
  $("#pasal-title").textContent = `${reg.pasal} — ${reg.pasalTitle}`;
  $("#pasal-meta").textContent = `${reg.title} · ${reg.subject} · ${reg.year} · Era ${reg.era}`;
  $("#pasal-original").innerHTML = reg.original.map((p) => `<p>${p}</p>`).join("");
  $("#pasal-explain").innerHTML = `<p>${reg.explanation}</p>`;
  $("#pasal-example").innerHTML = `<strong>Contoh Penerapan</strong><p>${reg.example}</p>`;
  $("#aside-reg").textContent = reg.title;
  $("#aside-number").textContent = reg.number;
  $("#aside-status").textContent = reg.status;
  $("#aside-source").textContent = reg.source;

  const prev = $("#pasal-prev");
  const next = $("#pasal-next");
  prev.disabled = idx <= 0;
  next.disabled = idx >= list.length - 1;
  prev.onclick = () => { if (idx > 0) { state.selectedRegulationId = list[idx - 1].id; renderDetail(); } };
  next.onclick = () => { if (idx < list.length - 1) { state.selectedRegulationId = list[idx + 1].id; renderDetail(); } };

  const bookmarks = loadSet(STORAGE.bookmarks);
  const progress = loadSet(STORAGE.progress);
  const bBtn = $("#bookmark-btn");
  const rBtn = $("#mark-read-btn");
  bBtn.classList.toggle("active", bookmarks.has(reg.id));
  bBtn.textContent = bookmarks.has(reg.id) ? "Tersimpan" : "Simpan Pasal";
  rBtn.classList.toggle("active", progress.has(reg.id));
  rBtn.textContent = progress.has(reg.id) ? "Sudah Dipelajari" : "Tandai Dipelajari";
  bBtn.onclick = () => {
    const s = loadSet(STORAGE.bookmarks);
    s.has(reg.id) ? s.delete(reg.id) : s.add(reg.id);
    saveSet(STORAGE.bookmarks, s); renderDetail(); renderBookmarks();
  };
  rBtn.onclick = () => {
    const s = loadSet(STORAGE.progress);
    s.has(reg.id) ? s.delete(reg.id) : s.add(reg.id);
    saveSet(STORAGE.progress, s); renderDetail(); renderProgress();
  };
}

function renderGlossary() {
  const q = state.glossaryQuery.toLowerCase();
  const items = GLOSSARY.filter((g) => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
  const index = $("#glossary-index");
  index.innerHTML = items.map((g) => {
    const realIdx = GLOSSARY.indexOf(g);
    return `<button class="index-item ${realIdx === state.selectedGlossary ? "active" : ""}" data-gidx="${realIdx}">${g.term}</button>`;
  }).join("") || '<div class="index-item">Istilah tidak ditemukan.</div>';
  index.querySelectorAll("[data-gidx]").forEach((btn) => btn.addEventListener("click", () => {
    state.selectedGlossary = Number(btn.dataset.gidx); renderGlossary();
  }));
  const g = GLOSSARY[state.selectedGlossary] || items[0] || GLOSSARY[0];
  if (g) state.selectedGlossary = GLOSSARY.indexOf(g);
  $("#glossary-entry").innerHTML = g ? `
    <h3>${g.term}</h3>
    <span class="term-latin">${g.latin || "Istilah hukum Indonesia"}</span>
    <p>${g.def}</p>
    <div class="term-related"><span>Terkait:</span> ${g.related}</div>
  ` : `<p>Istilah tidak ditemukan.</p>`;
}

const QUIZ = [
  { q: "Prinsip bahwa seseorang tidak dapat dipidana tanpa aturan yang ada sebelum perbuatan dilakukan disebut...", options: ["Asas praduga tak bersalah", "Asas legalitas", "Asas oportunitas", "Asas retroaktif"], answer: 1, explain: "Asas legalitas menegaskan tidak ada pidana tanpa aturan perundang-undangan yang berlaku sebelumnya." },
  { q: "Menurut UU No. 12 Tahun 2011, peraturan tertinggi dalam hierarki perundang-undangan Indonesia adalah...", options: ["Undang-Undang", "Ketetapan MPR", "UUD NRI Tahun 1945", "Peraturan Pemerintah"], answer: 2, explain: "UUD NRI Tahun 1945 menempati puncak hierarki peraturan perundang-undangan." },
  { q: "KUHAP baru yang memperbarui UU No. 8 Tahun 1981 adalah...", options: ["UU No. 1 Tahun 2023", "UU No. 20 Tahun 2025", "UU No. 2 Tahun 2026", "UU No. 39 Tahun 1999"], answer: 1, explain: "UU No. 20 Tahun 2025 mengesahkan KUHAP baru dan memperbarui prosedur acara pidana." },
  { q: "Pasal 1365 KUHPerdata berkaitan dengan...", options: ["Asas legalitas pidana", "Perbuatan melawan hukum", "Hak pilih warga negara", "Pembentukan peraturan"], answer: 1, explain: "Pasal 1365 KUHPerdata menjadi dasar gugatan ganti rugi atas perbuatan melawan hukum." },
  { q: "UU No. 2 Tahun 2026 mengatur tentang...", options: ["Sektor keuangan", "Pelindungan pekerja rumah tangga", "Penyiaran", "Pemilu"], answer: 1, explain: "UU No. 2 Tahun 2026 adalah UU Pelindungan Pekerja Rumah Tangga (PPRT)." }
];

function renderQuiz() {
  const box = $("#quiz-box");
  const i = state.quizIndex;
  if (i >= QUIZ.length) {
    box.innerHTML = `<p class="quiz-q">Kuis selesai</p><p class="muted">Skor Anda: <strong>${state.quizScore}/${QUIZ.length}</strong>.</p><div class="small-actions"><button class="btn btn-outline-dark btn-sm" id="quiz-restart">Ulangi Kuis</button></div>`;
    $("#quiz-restart").onclick = () => { state.quizIndex = 0; state.quizScore = 0; state.quizAnswered = false; renderQuiz(); };
    return;
  }
  const q = QUIZ[i];
  box.innerHTML = `
    <p class="quiz-q">${i + 1}. ${q.q}</p>
    ${q.options.map((o, oi) => `<button class="quiz-option" data-oi="${oi}">${o}</button>`).join("")}
    <div class="quiz-result" id="quiz-result"></div>
    <div class="small-actions"><button class="btn btn-outline-dark btn-sm" id="quiz-next" ${state.quizAnswered ? "" : "disabled"}>Pertanyaan Berikutnya</button></div>
  `;
  box.querySelectorAll("[data-oi]").forEach((btn) => btn.addEventListener("click", () => {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    const oi = Number(btn.dataset.oi);
    if (oi === q.answer) state.quizScore++;
    box.querySelectorAll("[data-oi]").forEach((b) => {
      const bOi = Number(b.dataset.oi);
      b.classList.toggle("correct", bOi === q.answer);
      if (bOi === oi && oi !== q.answer) b.classList.add("wrong");
    });
    $("#quiz-result").textContent = (oi === q.answer ? "Benar. " : "Belum tepat. ") + q.explain;
    $("#quiz-next").disabled = false;
  }));
  $("#quiz-next").onclick = () => { state.quizIndex++; state.quizAnswered = false; renderQuiz(); };
}

function renderCompare() {
  const opts = REGULATIONS.map((r) => `<option value="${r.id}">${r.number} — ${r.pasal}</option>`).join("");
  const a = $("#compare-a"), b = $("#compare-b");
  if (!a.options.length) {
    a.innerHTML = opts; b.innerHTML = opts;
    a.value = REGULATIONS[0].id;
    b.value = REGULATIONS[REGULATIONS.length - 1].id;
  }
  const ra = REGULATIONS.find((r) => r.id === a.value) || REGULATIONS[0];
  const rb = REGULATIONS.find((r) => r.id === b.value) || REGULATIONS[1];
  const card = (r) => `
    <div class="compare-box">
      <h4>${r.number}</h4>
      <p><strong>${r.pasal}</strong> — ${r.pasalTitle}</p>
      <p style="margin-top:8px;"><strong>Status:</strong> ${r.status} · <strong>Tahun:</strong> ${r.year}</p>
      <p style="margin-top:8px;"><strong>Subjek:</strong> ${r.subject}</p>
      <p style="margin-top:8px;"><strong>Inti:</strong> ${r.explanation}</p>
    </div>`;
  $("#compare-output").innerHTML = card(ra) + card(rb);
}

function initSearch() {
  $("#hero-search").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#reg-search").value = $("#hero-search-input").value.trim();
    renderRegulations(); renderDetail();
    document.getElementById("peraturan").scrollIntoView({ behavior: "smooth" });
  });
  $("#reg-filter").addEventListener("submit", (e) => { e.preventDefault(); renderRegulations(); renderDetail(); });
  $("#reg-search").addEventListener("input", () => { renderRegulations(); renderDetail(); });
  $("#reg-type").addEventListener("change", () => { renderRegulations(); renderDetail(); });
  $("#reg-year").addEventListener("change", () => { renderRegulations(); renderDetail(); });
  $("#glossary-search").addEventListener("input", (e) => { state.glossaryQuery = e.target.value; renderGlossary(); });
  $("#reset-progress").addEventListener("click", () => { localStorage.removeItem(STORAGE.progress); renderProgress(); renderDetail(); });
  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
}

document.addEventListener("DOMContentLoaded", () => {
  $("#stat-regs").textContent = String(REGULATIONS.length);
  $("#stat-glossary").textContent = String(GLOSSARY.length);
  initNav();
  renderCategories();
  renderArticles();
  renderTimeline();
  populateYearFilter();
  renderEraFilter();
  renderRegulations();
  renderDetail();
  renderBookmarks();
  renderProgress();
  renderGlossary();
  renderQuiz();
  renderCompare();
  initSearch();
  initReveal();
});
