import { addButtonsClickHandler } from "./addButtonsClickHandler";
import { renderCards } from "./renderCards";
import { data } from "./data.js";
import { modal } from "./card/generateModal.js";
import "./addBurgerMenu.js";
import "./timer.js";
import "./slider.js";
import "./scrollTop.js";

window.onload = function () {
  renderCards(data, true);
  addButtonsClickHandler();
};
