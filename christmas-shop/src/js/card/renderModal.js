import { generateModal } from "./generateModal";

export const renderModal = (card) => {
  const modal = generateModal(card);
  const container = getModalContainer() || getModalContainerHome();
  container.append(modal);
  document.querySelector("body").classList.add("body-no-scroll");
};

export const getModalContainer = () => document.querySelector(".modal_root");
export const getModalContainerHome = () => document.querySelector(".home_modal_root");
