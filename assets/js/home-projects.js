/*
let menuOpenBtn = document.getElementById("open-menu-button");
const mobileNavMenu = document.getElementById("mobile-navigation");

document.getElementById("open-menu-button").addEventListener("click", function () {
  toggleMobileNavOpenClosed();
});

function toggleMobileNavOpenClosed() {
  if (!(menuOpenBtn.classList.contains("is-open"))) {
    menuOpenBtn.classList.add("is-open");
    mobileNavMenu.classList.add("is-open");
  } else {
    menuOpenBtn.classList.remove("is-open");
    mobileNavMenu.classList.remove("is-open");
  };
};

When i click a folder tab:
  if its closed => close every other folder and open this one. 
  if its open => close this folder. 
*/
let docoTab = document.getElementById("home-doco-tab");
let docoContents = document.getElementById("home-doco-contents");
let interactiveTab = document.getElementById("home-interactive-tab");
let interactiveContents = document.getElementById("home-interactive-contents");
let researchTab = document.getElementById("home-research-tab");
let researchContents = document.getElementById("home-research-contents");

function toggleFolder (toggled) {
  if (toggled == "doco") {
    if (docoContents.classList.contains("open")) {
      docoContents.classList.remove("open");
    } else {
      interactiveContents.classList.remove("open");
      researchContents.classList.remove("open");
      docoContents.classList.add("open");
    }
  } else if (toggled == "interactive") {
    if (interactiveContents.classList.contains("open")) {
      interactiveContents.classList.remove("open");
    } else {
      docoContents.classList.remove("open");
      researchContents.classList.remove("open");
      interactiveContents.classList.add("open");
    }
  } else if (toggled == "research") {
    if (researchContents.classList.contains("open")) {
      researchContents.classList.remove("open");
    } else {
      interactiveContents.classList.remove("open");
      docoContents.classList.remove("open");
      researchContents.classList.add("open");
    }
  } else {
    alert("ToggleFolder function error. Unknown folder toggled. Please send me an email so I can fix this :)")
  }
}
