import { unblockUserInput } from './changePageInteraction';
import { startGame } from './startGame';
import { variables } from './variables';

export const repeatSequence = () => {
  const buttonRepeat = document.querySelector('.buttonRepeat');
  if (variables.isAttempt) {
    startGame(true);
    buttonRepeat.disabled = true;
    variables.isAttempt = false; //попытки больше нет
  }
};
