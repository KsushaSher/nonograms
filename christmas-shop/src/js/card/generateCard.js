import { renderModal } from "./renderModal";

export const generateCard = (data) => {
  const { id, name, category } = data;
  let template = "";
  let card = document.createElement("div");
  card.className = "card";
  card.setAttribute("data-id", id);
  card.addEventListener("click", () => renderModal(data));

  let classByCategory = {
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

  if (category && classByCategory[category]) {
    template += `<div class="${classByCategory[category].img}"></div>`;
  }
  if (category || name) {
    template += `<div class="card-description">`;

    if (category && classByCategory[category]) {
      template += `<h4 class="card-categories ${classByCategory[category].text}">${category}</h4>`;
    }

    name && (template += `<h3 class="card-name">${name}</h3>`);

    template += `</div>`;
  }

  card.innerHTML = template;
  return card;
};
