function pindahPage(tujuan) {
  window.location.href = tujuan;
}

function simpanNama() {
  let nama = document.getElementById("inputNama").value;
  localStorage.setItem("namaPemain", nama || "Player");
  pindahPage("countdown.html");
}

let timerCountdown;
let timeOutCountdown;

function countdown() {
  let angka = 3;
  let namaPemain = localStorage.getItem("namaPemain") || "Player";
  let tampilan = document.getElementById("angka");

  let tampilanNamaPemain = document.getElementById("namaPemain");
  tampilanNamaPemain.innerText = namaPemain;

  tampilan.innerText = angka;

  timerCountdown = setInterval(() => {
    angka--;

    if (angka > 0) {
      tampilan.innerText = angka;
    } else {
      clearInterval(timerCountdown);

      tampilan.innerText = 0;

      timeOutCountdown = setTimeout(() => {
        pindahPage("game.html");
      }, 1000);
    }
  }, 1000);
}

if (document.getElementById("angka")) {
  countdown();
}

let tikusTimer;
function tikusMuncul() {
  const semuaTikus = document.querySelectorAll(".mouse");
  const acak = Math.floor(Math.random() * semuaTikus.length);
  const tikus = semuaTikus[acak];

  tikus.classList.add("action");

  setTimeout(() => {
    tikus.classList.remove("action");
  }, 800);
}

let gameTimer;
let gameTimeOut;
let skor;
if (document.querySelector(".gameScreen")) {
  game();
}

function game() {
  skor = 0;
  let waktu = 60;

  let namaPemain = localStorage.getItem("namaPemain") || "Player";
  let gamePlayer = document.getElementById("namaPemain");
  gamePlayer.innerText = namaPemain;

  let waktuTampil = document.getElementById("waktu");
  waktuTampil.innerText = waktu;

  tikusTimer = setInterval(() => {
    tikusMuncul();
  }, 800);

  gameTimer = setInterval(() => {
    waktu--;
    console.log(waktu);

    if (waktu > 0) {
      waktuTampil.innerText = waktu;
    } else {
      clearInterval(gameTimer);
      clearInterval(tikusTimer);
      waktuTampil.innerText = "Waktu Habis";
      gameTimeOut = setTimeout(() => {
        pindahPage("result.html");
      }, 1000);
    }
  }, 1000);
}

if (document.getElementById("namaPemain")) {
  let namaPemain = localStorage.getItem("namaPemain") || "Player";
  let namaPemainAkhir = document.getElementById("namaPemain");
  namaPemainAkhir.innerText = namaPemain;
}
