const container = document.querySelector(".category_container");

let scrollAmount = 0;

function autoScroll() {
  scrollAmount += 1;
  container.scrollLeft = scrollAmount;

  if (scrollAmount >= container.scrollWidth - container.clientWidth) {
    scrollAmount = 0;
  }
}

setInterval(autoScroll, 40);

const menuIcon = document.querySelector(".navbar_icon i");
const resNavbar = document.querySelector(".res_navbar");

menuIcon.addEventListener("click", () => {
  resNavbar.classList.toggle("active");

  if (menuIcon.classList.contains("fa-bars")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  } else {
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }
});
