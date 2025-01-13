import { findGetButtons } from './findElements';
import { variables } from './variables';

const preventEvent = (event) => {
  event.stopPropagation();
  event.preventDefault();
};

export const blockUserInput = () => {
  const buttons = findGetButtons();
  buttons.forEach((el) => {
    el.disabled = true;
  });
  document.addEventListener('click', preventEvent, true);
  document.addEventListener('keydown', preventEvent, true);
};

export const unblockUserInput = () => {
  const buttons = findGetButtons();
  buttons.forEach((el) => {
    el.disabled = false;
  });

  if (!variables.toggleRepeat) {
    const buttonRepeat = document.querySelector('.buttonRepeat');
    buttonRepeat.disabled = 'true';
  }
  document.removeEventListener('click', preventEvent, true);
  document.removeEventListener('keydown', preventEvent, true);
};
