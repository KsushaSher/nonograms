import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { keyboardByLevel } from './constants';
import { processUserInput } from './processUserInput';
import { showSymbols } from './showSymbols';
import { variables } from './variables';

export const startGame = () => {
  const isLevel = document.querySelector('.level').getAttribute('data_id');
  const isRound = document.querySelector('.round').getAttribute('data_round');
  const sourceArray = keyboardByLevel[isLevel];
  const randomCharArray = sourceArray.slice().sort(() => Math.random() - 0.5);

  variables.randomCharArrayByRound = randomCharArray.slice(0, isRound * 2);
  variables.nodeList = Array.from(document.querySelectorAll('.key'));

  blockUserInput();
  showSymbols(variables.randomCharArrayByRound, variables.nodeList).then(() => {
    unblockUserInput();
    toggleButtonStart();
    processUserInput();
  });

  console.log('randomCharArrayByRound:', variables.randomCharArrayByRound); // НЕ УДАЛЯТЬ!
};

export const toggleButtonStart = () => {
  let buttonStart = document.querySelector('.buttonStart');
  if (buttonStart.classList.contains('invisible')) {
    buttonStart.classList.remove('invisible');
  }
  buttonStart.classList.add('invisible');
};
