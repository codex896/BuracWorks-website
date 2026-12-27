
// =====================================
// 1. THE NAVIGATION MENU
// =====================================

// Find the buttons and menu
const menuButton = document.getElementById("menubtn");
const closeMenuButton = document.getElementById("closeMenuBtn");

const navigationMenu = document.querySelector(".navigationmenu");
const menuBackdrop = document.querySelector(".menuBackdrop");


// Function to open the menu
function openMenu() {

  navigationMenu.classList.add("show");
  menuBackdrop.classList.add("show");

}


// Function to close the menu
function closeMenu() {

  navigationMenu.classList.remove("show");
  menuBackdrop.classList.remove("show");

}


// Open menu
menuButton.addEventListener("click", openMenu);


// Close menu using X
closeMenuButton.addEventListener("click", closeMenu);


// Close menu by clicking the blurred background
menuBackdrop.addEventListener("click", closeMenu);


// =====================================
// 2. THE NOVELS AND COMICS BUTTONS
// =====================================

const novelsButton = document.getElementById("novelsSectionBtn");
const comicsButton = document.getElementById("comicsSectionBtn");

const novelsSection = document.getElementById("novelsSection");
const comicsSection = document.getElementById("comicsSection");


// Show novels
novelsButton.addEventListener("click", function() {

  novelsSection.classList.add("active-section");
  comicsSection.classList.remove("active-section");

});


// Show comics
comicsButton.addEventListener("click", function() {

  comicsSection.classList.add("active-section");
  novelsSection.classList.remove("active-section");

});
