const prevArrow = document.querySelector(".left-arrow");
const nextArrow = document.querySelector(".right-arrow");
const sliderVis = document.querySelector(".slider__row_line");
const sliderLine = document.querySelector(".slider__row_line");

let currentPosition;

const calculateClickWidth = () => {
  countClick = window.innerWidth > 768 ? 3 : 6;
  const totalWidth = sliderLine.scrollWidth;
  const visibleArea = sliderVis.clientWidth;
  return (totalWidth - visibleArea) / countClick;
};

function updateButtons() {
  currentPosition === 0
    ? prevArrow.classList.add("disable_slider__button")
    : prevArrow.classList.remove("disable_slider__button");

  currentPosition === countClick
    ? nextArrow.classList.add("disable_slider__button")
    : nextArrow.classList.remove("disable_slider__button");
}

function moveSlider(direction) {
  currentPosition += direction;
  const translateValue = -(currentPosition * calculateClickWidth());
  sliderLine.style.transform = `translateX(${translateValue}px)`;
  updateButtons();
}

function initSlider() {
  countClick = window.innerWidth > 768 ? 3 : 6;
  currentPosition = 0;
  if (sliderLine) {
    sliderLine.style.transform = "translateX(0)";
    calculateClickWidth();
    updateButtons();
  }
}

prevArrow?.addEventListener("click", () => moveSlider(-1));
nextArrow?.addEventListener("click", () => moveSlider(1));
window.addEventListener("resize", initSlider);

initSlider();
