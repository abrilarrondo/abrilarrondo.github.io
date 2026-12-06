let menuOpenBtn = document.getElementById("open-menu-button");
const mobileNavMenu = document.getElementById("mobile-navigation");

document.getElementById("open-menu-button").addEventListener("click", function () {
  toggleMobileNavOpenClosed();
});

function toggleMobileNavOpenClosed() {
  if (!(menuOpenBtn.classList.contains("is-open"))) {
    menuOpenBtn.classList.add("is-open");
    mobileNavMenu.classList.add("is-open");
    window.scrollTo({top: 0, left: 0, behavior: "smooth"});
  } else {
    menuOpenBtn.classList.remove("is-open");
    mobileNavMenu.classList.remove("is-open");
  };
};