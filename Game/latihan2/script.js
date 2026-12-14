function pindahpage(tujuan) {
  let semuaPage = document.querySelectorAll(".page");

  semuaPage.forEach((page) => {
    page.classList.remove("active");
  });

  document.getElementById(tujuan).classList.add("active");
}

function login() {
  let nama = document.getElementById("namaPlayer");

  if (nama.value.trim() == "") {
    alert("Masukkan nama dahulu");
    return;
  } else {
    pindahpage("instruksi");
  }

  let namaPlayer = nama.value;
  console.log(namaPlayer);

  let namaScreen = document.querySelectorAll(".namaPlayer");

  namaScreen.forEach((nama) => {
    nama.innerText = namaPlayer;
  });
}
