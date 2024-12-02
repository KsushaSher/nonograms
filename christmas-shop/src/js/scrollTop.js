const arrowUp = document.querySelector(".arrow-up-button");

function hideButton() {
  if (window.innerWidth > 768) arrowUp.classList.remove("active-arrow-up");
  return;
}
const moveToTop = () => {
  console.log(1);
  window.scrollTo({ top: 0, behavior: "smooth" });
  arrowUp.classList.remove("active-arrow-up");
  arrowUp.removeEventListener("click", moveToTop);
};

const addButton = () => {
  if (window.scrollY > 300 && arrowUp) {
    console.log(2);
    arrowUp.classList.add("active-arrow-up");
    arrowUp.removeEventListener("click", moveToTop);
    arrowUp.addEventListener("click", moveToTop);
  } else {
    arrowUp?.classList.remove("active-arrow-up");
    arrowUp?.removeEventListener("click", moveToTop);
  }
};

window.addEventListener("scroll", addButton);
window.addEventListener("resize", hideButton);
