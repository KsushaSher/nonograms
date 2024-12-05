export const toggleClass = (element, className) => {
  const isActive = element.classList.contains(className);
  if (isActive) {
    element.classList.remove(className);
    document.querySelector("body").classList.remove("body-no-scroll");
  } else {
    element.classList.add(className);
    document.querySelector("body").classList.add("body-no-scroll");
  }
};
const navMenu = document.querySelector(".navigation");
const burgerMenu = document.querySelector(".burger");
const navLinks = document.querySelectorAll(".nav_item");

burgerMenu.addEventListener("click", () => {
  toggleClass(navMenu, "active");
  toggleClass(burgerMenu, "active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

[...navLinks].forEach((i) => {
  i.addEventListener("click", () => {
    navMenu.classList.remove("active");
    burgerMenu.classList.remove("active");
    document.querySelector("body").classList.remove("body-no-scroll");
  });
});

const deleteClassActive = () => {
  if (window.innerWidth > 768) {
    document.querySelector("body").classList.remove("body-no-scroll");
    const activeElements = document.querySelectorAll(".active");
    activeElements.forEach((el) => {
      el.classList.remove("active");
    });
  }
};
window.addEventListener("resize", deleteClassActive);
