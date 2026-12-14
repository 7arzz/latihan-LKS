let timerCountdown;
let timeOutCountdown;

let gameTimer;

let score = 0;

function pindahpage(tujuan) {
  let allPage = document.querySelectorAll(".page");

  allPage.forEach((page) => {
    page.classList.remove("active");
  });

  document.getElementById(tujuan).classList.add("active");
}

function login() {
  let nama = document.getElementById("inputNama");
  if (nama.value.trim() == "") {
    alert("masukkan nama terlebih dahulu");
    return;
  } else {
    pindahpage("instruksi");
  }

  let namaPlayer = nama.value.trim();

  let semuaNama = document.querySelectorAll(".namaPlayer");

  semuaNama.forEach((nama) => {
    nama.innerText = namaPlayer;
  });
}

function countdown() {
  pindahpage("countdown");

  let angka = 3;
  let tampilan = document.getElementById("numberCountdown");

  tampilan.innerText = angka;

  timerCountdown = setInterval(() => {
    angka--;

    if (angka > 0) {
      tampilan.innerText = angka;
    } else {
      clearInterval(timerCountdown);

      tampilan.innerText = "GO!!";

      timeOutCountdown = setTimeout(() => {
        Game();
      }, 1000);
    }
  }, 1000);
}

function Game() {
  pindahpage("game");
  let waktu = 60;
  score = 0;

  document.getElementById("score").innerText = score;

  gameTimer = setInterval(() => {
    waktu--;

    let waktuTampilan = document.getElementById("waktu");
    waktuTampilan.innerText = waktu;

    if (waktu > 0) {
      tikusKeluar();
    } else {
      clearInterval(gameTimer);
      pindahpage("gameOver");
    }
  }, 1000);
}

function tikusKeluar() {
  let semuaTikus = document.querySelectorAll(".tikus");

  semuaTikus.forEach((tikus) => {
    tikus.classList.remove("muncul");
  });

  let random = Math.floor(Math.random() * semuaTikus.length);
  let tikus = semuaTikus[random];

  tikus.classList.add("muncul");

  setTimeout(() => {
    tikus.classList.remove("muncul");
  }, 1000);
}

function pukulTikus() {
  tikus.classList.remove("muncul");
  score += 10;
}

function resetGame() {
  clearInterval(timerCountdown);
  clearTimeout(timeOutCountdown);
  clearInterval(gameTimer);

  document.getElementById("waktu").innerText = 10;
  document.getElementById("score").innerText = 0;

  document.getElementById("inputNama").value = "";
  document.querySelectorAll(".namaPlayer").innerText = "";

  let semuaTikus = document.querySelectorAll(".tikus");

  semuaTikus.forEach((tikus) => {
    tikus.classList.remove("muncul");
  });

  pindahpage("login");
}
