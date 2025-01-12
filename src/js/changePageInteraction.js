const getButtons = () =>
  document.querySelectorAll(
    '.buttonStart, .buttonNewGame, .level, .buttonStart, .buttonRepeat, .input'
  );

const preventEvent = (event) => {
  event.stopPropagation();
  event.preventDefault();
};

export const blockUserInput = () => {
  const buttons = getButtons();
  buttons.forEach((el) => {
    el.disabled = true;
  });
  document.addEventListener('click', preventEvent, true);
  document.addEventListener('keydown', preventEvent, true);
};

export const unblockUserInput = () => {
  const buttons = getButtons();
  buttons.forEach((el) => {
    el.disabled = false;
  });
  // const buttonStart = document.querySelector('.buttonStart');
  // buttonStart.disabled = true;
  document.removeEventListener('click', preventEvent, true);
  document.removeEventListener('keydown', preventEvent, true);
};
