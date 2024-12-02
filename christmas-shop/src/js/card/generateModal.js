import { getModalContainer } from "./renderModal";
import { getModalContainerHome } from "./renderModal";

export const generateModal = ({ id, name, description, category, superpowers }) => {
  // start active Snowflakes
  const genSnowflakes = (str) => {
    let notActiveSnowflakes = [false, false, false, false, false];
    let count = +str.slice(1, 2);
    return notActiveSnowflakes.map((item, index) => {
      if (index < count) return true;
      return false;
    });
  };
  // end active Snowflakes

  let template = "";
  const modal = document.createElement("section");
  modal.className = "background-modal";
  modal.setAttribute("data-id", id);
  const classByCategory = {
    ["For Work"]: {
      img: "image_gift-for-work",
      text: "category-work",
    },
    ["For Health"]: {
      img: "image_gift-for-health",
      text: "category-health",
    },
    ["For Harmony"]: {
      img: "image_gift-for-harmony",
      text: "category-harmony",
    },
  };

  template += `<div class="background-modal">`;
  template += `<div class="modal" onclick="event.stopPropagation()">`;
  template += `<div class="modal-button-close">
             </div>`;
  if (category && classByCategory[category]) {
    template += `<div class="${classByCategory[category].img}"></div>`;
  }
  template += `<div class="card-modal-description">`;
  if (category && classByCategory[category]) {
    template += `<h4 class="card-categories ${classByCategory[category].text}">${category}</h4>`;
  }
  name && (template += `<h3 class="card-name">${name}</h3>`);
  description && (template += `<p class="card-description-text">${description}</p>`);
  template += `<h4 class="superpower-title">Adds superpowers to:</h4>`;
  name &&
    (template += `<div class="superpower-section">
  <div class="superpower-name">Live</div>
  <div class="superpower-amount">${superpowers.live}</div>
  <div class="superpower-snowflakes">
  ${genSnowflakes(superpowers.live)
    .map((item) => `<div class="${item ? "snowflake snowflake-active" : "snowflake"}"></div>`)
    .join("")}
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Create</div>
  <div class="superpower-amount">${superpowers.create}</div>
  <div class="superpower-snowflakes">
  ${genSnowflakes(superpowers.create)
    .map((item) => `<div class="${item ? "snowflake snowflake-active" : "snowflake"}"></div>`)
    .join("")}
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Love</div>
  <div class="superpower-amount">${superpowers.love}</div>
  <div class="superpower-snowflakes">
  ${genSnowflakes(superpowers.love)
    .map((item) => `<div class="${item ? "snowflake snowflake-active" : "snowflake"}"></div>`)
    .join("")}
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Dream</div>
  <div class="superpower-amount">${superpowers.dream}</div>
  <div class="superpower-snowflakes">
  ${genSnowflakes(superpowers.dream)
    .map((item) => `<div class="${item ? "snowflake snowflake-active" : "snowflake"}"></div>`)
    .join("")}
  </div>
  </div>`);
  template += `</div>`;
  template += `</div>`;
  template += `</div>`;
  modal.innerHTML = template;

  // start close modal
  const closeModalWindow = () => {
    const modal_root = getModalContainer() || getModalContainerHome();
    console.log(modal_root);
    modal_root.innerHTML = "";
    document.removeEventListener("keypress", handleKeyPress);
    document.querySelector("body").classList.remove("body-no-scroll");
  };
  const closeButton = modal.querySelector(".modal-button-close");
  closeButton.addEventListener("click", () => closeModalWindow());

  const backgroundCloseModal = modal.querySelector(".background-modal");
  backgroundCloseModal.addEventListener("click", () => closeModalWindow());

  const handleKeyPress = (e) => {
    if (e.code === "Escape") closeModalWindow();
  };
  document.addEventListener("keydown", handleKeyPress);
  // end close modal

  return modal;
};
