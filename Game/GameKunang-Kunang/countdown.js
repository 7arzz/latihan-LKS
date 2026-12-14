function startCountdown() {
  const cd = document.getElementById("countdown");
  cd.classList.remove("hidden");

  let c = 3;
  cd.textContent = c;

  const timer = setInterval(() => {
    c--;
    if (c > 0) {
      cd.textContent = c;
    } else {
      cd.textContent = "GO!";
      clearInterval(timer);

      setTimeout(() => {
        cd.classList.add("hidden");
        startGame();
      }, 1000);
    }
  }, 1000);
}