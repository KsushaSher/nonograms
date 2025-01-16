import { blockUserInput, unblockUserInput } from './changePageInteraction';
import { genLayout } from './Components/genLayout';
import { keyboardByLevel } from './constants';
import {
  findControls,
  findGameParameters,
  findHeader,
  findInputWrapper,
  findRootMessage,
  findSelect,
} from './findElements';
import { startUserInput } from './startUserInput';
import { showSymbols } from './showSymbols';
import { variables } from './variables';
import { genElement } from './Components/genElement';
import { repeatSequence } from './repeatSequence';

export const startGame = (repeat = false) => {
  if (!repeat) {
    const buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
      'New Game',
    ]);
    const round = genElement(
      'div',
      { class: 'round', data_round: variables.currentRound },
      [`Round: ${variables.currentRound}/5`]
    );
    const input = genElement('input', { class: 'input', readonly: 'readonly' });
    const buttonRepeat = genElement(
      'button',
      { class: 'buttonRepeat', disabled: variables.toggleRepeat },
      ['Repeat the sequence']
    );
    findHeader().prepend(buttonNewGame);
    findGameParameters().append(round);
    findInputWrapper().prepend(input);
    findControls().append(buttonRepeat);
    buttonNewGame.addEventListener('click', startNewGame);
    buttonRepeat.addEventListener('click', repeatSequence);
  }

  const randomArray = repeat
    ? variables.randomArrayByRound
    : genRandomArrayByRound();

  blockUserInput();
  toggleButtonStart();
  showSymbols(randomArray).then(() => {
    unblockUserInput();
    startUserInput();
  });
  findSelect().setAttribute('disabled', 'disabled');
};

export const genRandomArrayByRound = () => {
  const round = variables.currentRound;
  const sourceArray = keyboardByLevel[variables.valueLevel];
  const randomCharArray = sourceArray.slice().sort(() => Math.random() - 0.5);
  const randomCharArrayByRound = randomCharArray.slice(0, round * 2);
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
