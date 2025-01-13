import { startGame } from './startGame';
import { variables } from './variables';

export const repeatSequence = () => {
  const buttonRepeat = document.querySelector('.buttonRepeat');
  if (variables.toggleRepeat) {
    startGame(true);
    variables.toggleRepeat = false; //попытки больше нет
    buttonRepeat.disabled = true;
  }
};
