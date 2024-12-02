import { data } from "./data";
import { renderCards } from "./renderCards";

export const addButtonsClickHandler = () => {
  document.querySelector(".gifts__buttons")?.addEventListener("click", (e) => {
    if (e.target.classList.contains("content_button")) {
      let clickedButton = e.target;
      removeClassSelectedButton();
      selectClickedButton(clickedButton);
      if (clickedButton.innerText === "ALL") {
        showAllCards();
      } else {
        filterCardBySelectedButton(clickedButton.innerText);
      }
    }
  });
};
const removeClassSelectedButton = () => {
  let buttons = document.querySelectorAll(".gifts__buttons .content_button");
  buttons.forEach((button) => {
    button.classList.remove("button-selected");
  });
};
const selectClickedButton = (clickedButton) => {
  clickedButton.classList.add("button-selected");
};
const showAllCards = () => {
  renderCards(data, true);
};
const filterCardBySelectedButton = (selectedButton) => {
  const filteredArray = data.filter(
    (item) => item.category.toUpperCase() === selectedButton.toUpperCase()
  );
  renderCards(filteredArray);
};
addButtonsClickHandler();
