import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { showSymbols } from './showSymbols';
import { variables } from './variables';

export const repeatSequence = () => {
  const buttonRepeat = document.querySelector('.buttonRepeat');
  if (variables.isAttempt) {
    blockUserInput();
    showSymbols(variables.randomCharArrayByRound, variables.nodeList).then(
      () => {
        unblockUserInput();
        buttonRepeat.disabled = true;
      }
    );
    variables.isAttempt = false;
  }
};
