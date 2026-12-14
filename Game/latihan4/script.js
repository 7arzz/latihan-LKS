function pindahPage(tujuan) {
  window.location.href = tujuan;
}

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem("leaderboard")) || [];
  } catch (e) {
    return [];
  }
}

function login() {
  let inputPlayer = document.getElementById("inputPlayer");
  let namaPlayer = inputPlayer.value.trim();

  if (namaPlayer == "") {
    alert("Nama Harus di isi terlebih dahulu");
  } else if (namaPlayer.length > 16) {
    alert("nama tidak boleh lebih dari 16 karakter");
  } else {
    localStorage.setItem("namaPlayer", namaPlayer);
    pindahPage("countdown.html");
  }
}

let semuaNama = document.querySelectorAll(".namaPlayer");
let savedNama = localStorage.getItem("namaPlayer");
if (semuaNama.length > 0 && savedNama) {
  semuaNama.forEach((n) => {
    n.textContent = savedNama;
  });
}

let rekorTertinggi = document.getElementById("rekorTertinggi");
if (rekorTertinggi) {
  let leaderboard = getLeaderboard();
  if (leaderboard.length > 0) {
    rekorTertinggi.textContent =
      leaderboard[0].skor + " poin (" + leaderboard[0].nama + ")";
  } else {
    rekorTertinggi.textContent = "Belum Ada";
  }
}

let timerCountdown;
let timeOutCountdown;
function countdown() {
  clearInterval(timerCountdown);
  clearTimeout(timeOutCountdown);

  let angka = document.getElementById("angka");
  let timer = 3;

  angka.textContent = timer;

  timerCountdown = setInterval(() => {
    timer--;
    if (timer > 0) {
      angka.textContent = timer;
    } else {
      angka.textContent = "GO!!";
      clearInterval(timerCountdown);
      timeOutCountdown = setTimeout(() => {
        pindahPage("game.html");
      }, 1000);
    }
  }, 1000);
}

if (document.getElementById("angka")) {
  countdown();
}

let timerGame;
let timeOutGame;
let tikusTimeOut;
let skor = 0;
let gameAktif = false;
let indeksTerakhir = -1;

function simpanSkor(nama, nilaiSkor) {
  let leaderboard = getLeaderboard();
  let skorTertinggiSebelumnya =
    leaderboard.length > 0 ? leaderboard[0].skor : 0;
  let juaraBaru = nilaiSkor > 0 && nilaiSkor > skorTertinggiSebelumnya;

  localStorage.setItem("skorTerakhir", nilaiSkor);
  localStorage.setItem("isJuaraBaru", juaraBaru ? "true" : "false");

  leaderboard.push({
    nama: nama,
    skor: nilaiSkor,
  });

  leaderboard.sort((a, b) => b.skor - a.skor);
  leaderboard = leaderboard.slice(0, 8);

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function tikus() {
  clearTimeout(tikusTimeOut);
  const semuaTikus = document.querySelectorAll(".mouse");
  if (semuaTikus.length === 0) return;

  semuaTikus.forEach((m) => m.classList.remove("active"));

  let acak = Math.floor(Math.random() * semuaTikus.length);
  if (semuaTikus.length > 1 && acak === indeksTerakhir) {
    acak = (acak + 1) % semuaTikus.length;
  }
  indeksTerakhir = acak;

  const tikusAktif = semuaTikus[acak];
  tikusAktif.classList.add("active");

  tikusTimeOut = setTimeout(() => {
    tikusAktif.classList.remove("active");
  }, 800);
}

function game() {
  clearInterval(timerGame);
  clearTimeout(timeOutGame);
  clearTimeout(tikusTimeOut);

  let waktuMain = 60;
  skor = 0;
  gameAktif = true;
  indeksTerakhir = -1;

  let tampilanWaktu = document.querySelector(".waktu");
  let tampilanSkor = document.querySelector(".skor");
  let semuaLubang = document.querySelectorAll(".hole");

  tampilanWaktu.textContent = waktuMain;
  tampilanSkor.textContent = skor;

  semuaLubang.forEach((hole) => {
    hole.onclick = () => {
      if (!gameAktif) return;
      const mouse = hole.querySelector(".mouse");
      if (mouse && mouse.classList.contains("active")) {
        mouse.classList.remove("active");
        skor++;
        tampilanSkor.textContent = skor;
      }
    };
  });

  tikus();

  timerGame = setInterval(() => {
    waktuMain--;

    if (waktuMain > 0) {
      tampilanWaktu.textContent = waktuMain;
      tikus();
    } else {
      gameAktif = false;
      clearInterval(timerGame);
      clearTimeout(tikusTimeOut);
      document
        .querySelectorAll(".mouse")
        .forEach((m) => m.classList.remove("active"));

      tampilanWaktu.textContent = "Waktu Habis";

      let namaPemain = localStorage.getItem("namaPlayer") || "Player";
      simpanSkor(namaPemain, skor);

      timeOutGame = setTimeout(() => {
        pindahPage("result.html");
      }, 1000);
    }
  }, 1000);
}

if (document.getElementById("game")) {
  game();
}

if (document.getElementById("result")) {
  let skorAkhir = localStorage.getItem("skorTerakhir") || "0";
  let isJuaraBaru = localStorage.getItem("isJuaraBaru") === "true";
  let leaderboard = getLeaderboard();

  let elSkorAkhir = document.getElementById("skorAkhir");
  let elJudulHasil = document.getElementById("judulHasil");
  let elPesanHasil = document.getElementById("pesanHasil");

  if (elSkorAkhir) elSkorAkhir.textContent = skorAkhir;

  if (elJudulHasil && elPesanHasil) {
    if (isJuaraBaru) {
      elJudulHasil.textContent = "Juara baru!";
      elPesanHasil.textContent = "Skor tertinggi saat ini. Luar biasa!";
    } else {
      elJudulHasil.textContent = "Ronde Selesai!";
      let skorTertinggi = leaderboard.length > 0 ? leaderboard[0].skor : 0;
      elPesanHasil.textContent =
        "Skor tertinggi saat ini: " + skorTertinggi + " poin";
    }
  }
}

function renderLeaderboard() {
  let daftar = document.getElementById("daftarPeringkat");
  if (!daftar) return;

  let leaderboard = getLeaderboard();
  daftar.innerHTML = "";

  if (leaderboard.length === 0) {
    let kosong = document.createElement("p");
    kosong.className = "leaderboard-empty";
    kosong.textContent = "Belum ada skor tersimpan.";
    daftar.appendChild(kosong);
    return;
  }

  leaderboard.forEach((item, index) => {
    let baris = document.createElement("div");
    baris.className =
      index === 0 ? "leaderboard-item rank-1" : "leaderboard-item";

    let kiri = document.createElement("div");
    kiri.className = "leaderboard-left";

    let badge = document.createElement("span");
    badge.className = "rank-badge";
    badge.textContent = index + 1;

    let nama = document.createElement("span");
    nama.className = "leaderboard-name";
    nama.textContent = item.nama;

    kiri.appendChild(badge);
    kiri.appendChild(nama);

    let poin = document.createElement("span");
    poin.className = "leaderboard-score";
    poin.textContent = item.skor + " poin";

    baris.appendChild(kiri);
    baris.appendChild(poin);
    daftar.appendChild(baris);
  });
}

function hapusSemuaSkor() {
  localStorage.removeItem("leaderboard");
  renderLeaderboard();
}

if (document.getElementById("leaderboard")) {
  renderLeaderboard();
}
