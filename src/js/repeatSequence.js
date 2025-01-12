import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { showSymbols } from './showSymbols';
import { variables } from './variables';

export const repeatSequence = () => {
  console.log(
    'variables.randomCharArrayByRound',
    variables.randomCharArrayByRound
  );
  if (variables.isAttempt) {
    blockUserInput();
    showSymbols(variables.randomCharArrayByRound, variables.nodeList).then(
      () => {
        unblockUserInput();
      }
    );
    variables.isAttempt = false;
  }
};
