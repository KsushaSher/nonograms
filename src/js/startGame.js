import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { keyboardByLevel } from './constants';
import { processUserInput } from './processUserInput';
import { showSymbols } from './showSymbols';
import { variables } from './variables';

export const startGame = (repeat = false) => {
  const randomArray = repeat
    ? variables.randomArrayByRound
    : genRandomArrayByRound();

  console.log('randomArray:', randomArray);

  blockUserInput();
  showSymbols(randomArray).then(() => {
    unblockUserInput();
    toggleButtonStart();
    processUserInput();
  });
};

export const genRandomArrayByRound = () => {
  const round = variables.currentRound;
  const sourceArray = keyboardByLevel[variables.valueLevel];
  const randomCharArray = sourceArray.slice().sort(() => Math.random() - 0.5);
  const randomCharArrayByRound = randomCharArray.slice(0, round * 1); // ИЗМЕНИТЬ НА *2 !!!
  variables.randomArrayByRound = randomCharArrayByRound;
  return randomCharArrayByRound;
};

export const toggleButtonStart = () => {
  let buttonStart = document.querySelector('.buttonStart');
  if (buttonStart?.classList.contains('invisible')) {
    buttonStart.classList.remove('invisible');
  }
  buttonStart?.classList.add('invisible');
};
