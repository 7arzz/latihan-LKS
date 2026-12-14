(function () {
  "use strict";

  /* ---------- Konfigurasi ---------- */
  const DURATION = 60; // detik
  const HOLE_COUNT = 9;
  const POINTS = 10;
  const COUNTDOWN_START = 3;
  const STORAGE_KEY = "pukul_tikus_leaderboard_v1";
  const MAX_ENTRIES = 10;

  /* ---------- Elemen ---------- */
  const $ = (s) => document.querySelector(s);
  const pages = document.querySelectorAll(".page");

  const loginForm = $("#login-form");
  const nameInput = $("#player-name");
  const loginError = $("#login-error");
  const helpName = $("#help-name");
  const countdownNumber = $("#countdown-number");
  const board = $("#board");
  const hudName = $("#hud-name");
  const hudScore = $("#hud-score");
  const hudTime = $("#hud-time");
  const timeFill = $("#time-fill");
  const gameover = $("#gameover");
  const finalScore = $("#final-score");
  const finalRank = $("#final-rank");
  const lbList = $("#lb-list");
  const lbEmpty = $("#lb-empty");
  const hammer = $("#hammer");

  /* ---------- State ---------- */
  const state = {
    name: "",
    score: 0,
    playing: false,
    startAt: 0,
    endAt: 0,
    spawnTimer: null,
    tickTimer: null,
    holes: [], // { el, mole, active, hit, timer }
    memoryBoard: [], // cadangan bila localStorage tidak tersedia
  };

  /* ---------- Util ---------- */
  function showPage(id) {
    pages.forEach((p) => p.classList.toggle("active", p.id === id));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  /* ---------- Leaderboard ---------- */
  function loadBoard() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) return data;
      }
    } catch (e) {
      /* abaikan */
    }
    return state.memoryBoard;
  }

  function saveBoard(list) {
    state.memoryBoard = list;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      /* abaikan */
    }
  }

  function addScore(name, score) {
    const entry = {
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      name,
      score,
      at: Date.now(),
    };
    const list = loadBoard().concat(entry);
    list.sort((a, b) => b.score - a.score || a.at - b.at);
    const top = list.slice(0, MAX_ENTRIES);
    saveBoard(top);
    const rank = top.findIndex((e) => e.id === entry.id);
    return { id: entry.id, rank: rank === -1 ? null : rank + 1 };
  }

  function renderBoard(highlightId) {
    const list = loadBoard();
    lbList.textContent = "";
    lbEmpty.hidden = list.length > 0;
    list.forEach((e) => {
      const li = document.createElement("li");
      if (e.id === highlightId) li.classList.add("me");
      const nm = document.createElement("span");
      nm.className = "nm";
      nm.textContent = e.name;
      const sc = document.createElement("span");
      sc.className = "sc";
      sc.textContent = e.score;
      li.append(nm, sc);
      lbList.appendChild(li);
    });
  }

  /* ---------- Papan permainan ---------- */
  function buildBoard() {
    board.textContent = "";
    state.holes = [];
    for (let i = 0; i < HOLE_COUNT; i++) {
      const hole = document.createElement("div");
      hole.className = "hole";
      hole.dataset.index = i;
      hole.innerHTML =
        '<div class="pit"></div>' +
        '<div class="clip"><div class="mole">' +
        '<span class="ear l"></span><span class="ear r"></span>' +
        '<span class="face">' +
        '<span class="eye l"></span><span class="eye r"></span>' +
        '<span class="nose"></span><span class="tooth"></span>' +
        "</span>" +
        "</div></div>" +
        '<div class="rim"></div>';
      board.appendChild(hole);
      state.holes.push({
        el: hole,
        mole: hole.querySelector(".mole"),
        active: false,
        hit: false,
        timer: null,
      });
    }
  }

  function showMole(i, duration) {
    const h = state.holes[i];
    h.active = true;
    h.hit = false;
    h.mole.classList.remove("hit");
    h.mole.classList.add("up");
    h.timer = setTimeout(() => hideMole(i), duration);
  }

  function hideMole(i) {
    const h = state.holes[i];
    clearTimeout(h.timer);
    h.timer = null;
    h.active = false;
    h.hit = false;
    h.mole.classList.remove("up", "hit");
  }

  function hitMole(i) {
    const h = state.holes[i];
    clearTimeout(h.timer);
    h.hit = true;
    h.mole.classList.add("hit");
    state.score += POINTS;
    hudScore.textContent = state.score;
    spawnPopup(h.el);
    h.timer = setTimeout(() => hideMole(i), 350);
  }

  function spawnPopup(holeEl) {
    const p = document.createElement("span");
    p.className = "pop-score";
    p.textContent = "+" + POINTS;
    holeEl.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
    setTimeout(() => p.remove(), 1000); // jaga-jaga jika animasi dimatikan
  }

  /* ---------- Spawn acak ---------- */
  function spawnLoop() {
    if (!state.playing) return;
    const elapsed = (performance.now() - state.startAt) / 1000;

    // semakin lama, semakin banyak tikus sekaligus & semakin cepat
    const maxAtOnce = elapsed < 20 ? 1 : elapsed < 40 ? 2 : 3;
    const activeCount = state.holes.filter((h) => h.active).length;

    if (activeCount < maxAtOnce) {
      const free = state.holes
        .map((h, i) => (h.active ? -1 : i))
        .filter((i) => i !== -1);
      if (free.length) {
        const pick = free[Math.floor(Math.random() * free.length)];
        const upTime = Math.max(450, rand(750, 1150) - elapsed * 7);
        showMole(pick, upTime);
      }
    }

    const next = Math.max(220, rand(380, 780) - elapsed * 6);
    state.spawnTimer = setTimeout(spawnLoop, next);
  }

  /* ---------- Waktu ---------- */
  function tick() {
    const now = performance.now();
    const remaining = Math.max(0, state.endAt - now);
    const secs = Math.ceil(remaining / 1000);
    hudTime.textContent = secs;
    timeFill.style.width = (remaining / (DURATION * 1000)) * 100 + "%";
    const low = secs <= 10;
    timeFill.classList.toggle("low", low);
    hudTime.parentElement.classList.toggle("low", low);
    if (remaining <= 0) endGame();
  }

  /* ---------- Alur permainan ---------- */
  function startCountdown() {
    showPage("page-countdown");
    let n = COUNTDOWN_START;
    const show = (text) => {
      countdownNumber.textContent = text;
      countdownNumber.classList.remove("pop");
      void countdownNumber.offsetWidth; // restart animasi
      countdownNumber.classList.add("pop");
    };
    show(n);
    const t = setInterval(() => {
      n--;
      if (n > 0) {
        show(n);
      } else if (n === 0) {
        show("Pukul!");
      } else {
        clearInterval(t);
        startGame();
      }
    }, 800);
  }

  function startGame() {
    buildBoard();
    state.score = 0;
    state.playing = true;
    hudName.textContent = state.name;
    hudScore.textContent = "0";
    hudTime.textContent = DURATION;
    hudTime.parentElement.classList.remove("low");
    timeFill.style.width = "100%";
    timeFill.classList.remove("low");
    gameover.hidden = true;
    renderBoard();
    showPage("page-game");
    document.body.classList.add("playing");

    state.startAt = performance.now();
    state.endAt = state.startAt + DURATION * 1000;
    state.tickTimer = setInterval(tick, 100);
    state.spawnTimer = setTimeout(spawnLoop, 500);
  }

  function endGame() {
    if (!state.playing) return;
    state.playing = false;
    clearInterval(state.tickTimer);
    clearTimeout(state.spawnTimer);
    state.holes.forEach((_, i) => hideMole(i));
    document.body.classList.remove("playing");
    hammer.classList.remove("show", "swing");
    hudTime.textContent = "0";
    timeFill.style.width = "0%";

    const result = addScore(state.name, state.score);
    renderBoard(result.id);
    finalScore.textContent = state.score;
    finalRank.textContent = result.rank
      ? "Kamu di peringkat " + result.rank + " papan peringkat!"
      : "Belum masuk 10 besar. Coba lagi!";
    gameover.hidden = false;
  }

  /* ---------- Input pukulan ---------- */
  board.addEventListener("pointerdown", (e) => {
    if (!state.playing) return;
    const moleEl = e.target.closest(".mole");
    if (!moleEl) return;
    const holeEl = moleEl.closest(".hole");
    const i = Number(holeEl.dataset.index);
    const h = state.holes[i];
    if (h.active && !h.hit) hitMole(i);
  });

  /* ---------- Palu mengikuti pointer ---------- */
  let hideHammerTimer = null;

  function moveHammer(e) {
    hammer.style.transform =
      "translate(" + e.clientX + "px," + e.clientY + "px)";
  }

  document.addEventListener("pointermove", (e) => {
    if (!state.playing || e.pointerType !== "mouse") return;
    moveHammer(e);
    hammer.classList.add("show");
  });

  document.addEventListener("pointerdown", (e) => {
    if (!state.playing) return;
    moveHammer(e);
    hammer.classList.add("show", "swing");
    clearTimeout(hideHammerTimer);
    hideHammerTimer = setTimeout(() => {
      hammer.classList.remove("swing");
      if (e.pointerType !== "mouse") hammer.classList.remove("show");
    }, 120);
  });

  document.addEventListener("pointerleave", () =>
    hammer.classList.remove("show"),
  );

  /* ---------- Login & navigasi ---------- */
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim().replace(/\s+/g, " ");
    if (name.length < 2) {
      loginError.textContent = "Nama minimal 2 karakter.";
      nameInput.focus();
      return;
    }
    loginError.textContent = "";
    state.name = name;
    helpName.textContent = name;
    showPage("page-help");
  });

  nameInput.addEventListener("input", () => {
    loginError.textContent = "";
  });

  $("#btn-back").addEventListener("click", () => {
    showPage("page-login");
    nameInput.focus();
  });
  $("#btn-start").addEventListener("click", startCountdown);
  $("#btn-again").addEventListener("click", startCountdown);
  $("#btn-change").addEventListener("click", () => {
    nameInput.value = "";
    showPage("page-login");
    nameInput.focus();
  });

  /* ---------- Awal ---------- */
  buildBoard();
  renderBoard();
})();
