let search = document.querySelector(".search");
let headerSearch = document.querySelector(".header-search-btn");
let asideSearch = document.querySelector(".search-btn");
let header = document.querySelector(".header-h1");
let header2 = document.querySelector(".header-h1-410");
let header3 = document.querySelector(".header-h1-370");
let closeSearch = document.querySelector(".close-search");
let main = document.querySelector("main");
let asm = document.querySelector("aside");
let AddRecoveryPhone = document.querySelector("#addrp");
let closeBtn = document.querySelector(".close-btn");
let modal = document.querySelector(".modal");
let blure = document.querySelector(".blur");
let closeBton = document.getElementById("close-btn")

function addSearch() {
  search.classList.remove("hidden");
  header.classList.add("hidden");
  header2.classList.add("hidden");
  header3.classList.add("hidden");
}
function removeSearch() {
  search.classList.add("hidden");
  header.classList.remove("hidden");
  header2.classList.remove("hidden");
  header3.classList.remove("hidden");
}
function removeHidden() {
  modal.classList.remove("hidden");
  blure.classList.remove("hidden");
}
function addHidden() {
  modal.classList.add("hidden");
  blure.classList.add("hidden");
}
headerSearch.addEventListener("click", addSearch);
asideSearch.addEventListener("click", addSearch);
closeSearch.addEventListener("click", removeSearch);
main.addEventListener("click", removeSearch);
AddRecoveryPhone.addEventListener("click", removeHidden);
closeBton.addEventListener("click", addHidden);
blure.addEventListener("click", addHidden);
