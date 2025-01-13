import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { genLayout } from './Components/genLayout';
import { keyboardByLevel } from './constants';
import { findRootMessage, findSelect } from './findElements';
import { startUserInput } from './startUserInput';
import { showSymbols } from './showSymbols';
import { variables } from './variables';
import { changeLevel } from './changeLevel';

export const startGame = (repeat = false) => {
  const randomArray = repeat
    ? variables.randomArrayByRound
    : genRandomArrayByRound();

  blockUserInput();
  showSymbols(randomArray).then(() => {
    unblockUserInput();
    toggleButtonStart();
    startUserInput();
  });
  findSelect().removeEventListener('change', changeLevel);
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

export const startNewGame = () => {
  findRootMessage().innerHtml = '';
  variables.toggleRepeat = true;
  variables.currentRound = 1;
  variables.randomArrayByRound = [];
  genLayout();
};
