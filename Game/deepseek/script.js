let skor = 0;
let waktu = 60;

let timerGame;
let timerCountdown;
let timeoutCountdown;

let tikusAktif = null;
let timerTikus;
let intervalTikus;

function pindahPage(idTujuan) {
  let semuaPage = document.querySelectorAll(".page");

  semuaPage.forEach(function (page) {
    page.classList.remove("active");
  });

  document.getElementById(idTujuan).classList.add("active");
}

function login() {
  let input = document.getElementById("inputNama");

  if (input.value.trim() === "") {
    alert("Masukkan nama terlebih dahulu!");
    return;
  }

  let nama = input.value.trim();

  document.querySelector(".nama-player").innerText = nama;
  document.getElementById("game-player-name").innerText = nama;

  pindahPage("instruksi");
}

function countdown() {
  pindahPage("countdown");

  let angka = 3;
  let tampilan = document.querySelector(".countdown-number");

  clearInterval(timerCountdown);
  clearTimeout(timeoutCountdown);

  tampilan.innerText = angka;

  timerCountdown = setInterval(() => {
    angka--;

    if (angka > 0) {
      tampilan.innerText = angka;
    } else {
      clearInterval(timerCountdown);
      tampilan.innerText = "GO!";

      timeoutCountdown = setTimeout(() => {
        pindahPage("page-game");
        playGame();
      }, 1000);
    }
  }, 1000);
}

function playGame() {
  let waktuMain = document.getElementById("game-time");

  clearInterval(timerGame);
  clearInterval(intervalTikus);
  clearTimeout(timerTikus);

  skor = 0;
  waktu = 60;

  document.getElementById("game-score").innerText = skor;
  waktuMain.innerText = waktu;

  munculTikus();

  intervalTikus = setInterval(function () {
    munculTikus();
  }, 1000);

  timerGame = setInterval(() => {
    waktu--;
    waktuMain.innerText = waktu;

    if (waktu <= 0) {
      clearInterval(timerGame);
      clearInterval(intervalTikus);
      clearTimeout(timerTikus);

      document.querySelectorAll(".tikus").forEach(function (tikus) {
        tikus.classList.remove("muncul");
      });

      tikusAktif = null;

      document.getElementById("final-score").innerText = skor;
      document.getElementById("final-player-name").innerText =
        document.getElementById("game-player-name").innerText;

      pindahPage("page-gameover");
    }
  }, 1000);
}

function resetGame() {
  clearInterval(timerGame);
  clearInterval(timerCountdown);
  clearTimeout(timeoutCountdown);

  skor = 0;
  waktu = 60;

  document.getElementById("game-score").innerText = skor;
  document.getElementById("game-time").innerText = waktu;
  document.getElementById("final-score").innerText = skor;

  document.getElementById("inputNama").value = "";
  document.querySelector(".nama-player").innerText = "nama";
  document.getElementById("game-player-name").innerText = "-";
  document.getElementById("final-player-name").innerText = "Pemain";

  document.querySelector(".countdown-number").innerText = "3";

  clearInterval(intervalTikus);
  clearTimeout(timerTikus);

  tikusAktif = null;

  document.querySelectorAll(".tikus").forEach((tikus) => {
    tikus.classList.remove("muncul");
  });

  pindahPage("login");
}

function munculTikus() {
  let semuaTikus = document.querySelectorAll(".tikus");

  semuaTikus.forEach(function (tikus) {
    tikus.classList.remove("muncul");
  });

  let angkaAcak = Math.floor(Math.random() * semuaTikus.length);

  let tikus = semuaTikus[angkaAcak];

  tikusAktif = tikus;
  tikus.classList.add("muncul");

  clearTimeout(timerTikus);

  timerTikus = setTimeout(function () {
    if (tikusAktif === tikus) {
      tikus.classList.remove("muncul");
      tikusAktif = null;
    }
  }, 800);
}

function pukulTikus(tikus) {
  if (tikus !== tikusAktif) {
    return;
  }

  skor += 10;

  document.getElementById("game-score").innerText = skor;

  tikus.classList.remove("muncul");

  tikusAktif = null;

  clearTimeout(timerTikus);
}

document.querySelectorAll(".tikus").forEach(function (tikus) {
  tikus.addEventListener("click", function () {
    pukulTikus(tikus);
  });
});
