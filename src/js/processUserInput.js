import { genElement } from './Components/genElement';
import { genLayout } from './Components/genLayout';
import { keyboardByLevel } from './constants';
import { findKeys, root } from './findElements';
import { startGame, toggleButtonStart } from './startGame';
import { variables } from './variables';

const getInput = () => {
  return document.querySelector('.input');
};

export const processUserInput = () => {
  getInput().focus();
  findKeys().forEach((node) => {
    node.addEventListener('click', checkReceivedValue);
  });
  document.addEventListener('keydown', checkReceivedValue);
};

const checkReceivedValue = (e) => {
  let currentValue;
  if (e.type === 'click') {
    currentValue = e.target.getAttribute('data_key');
  } else if (e.type === 'keydown') {
    currentValue = e.key.toUpperCase();
  }
  if (!currentValue) return;

  setValueOnInput(currentValue);
  const userChars = getInput().value;
  const randomChars = variables.randomArrayByRound.join('');
  if (randomChars.startsWith(userChars)) {
    if (randomChars.length === userChars.length)
      variables.currentRound === 5
        ? showMessageVictory(true)
        : showMessageVictory();
  } else {
    showMessageError();
  }
};

const showMessageError = () => {
  const nextButton = genElement('button', { class: 'nextButton' }, ['Next']);
  const message = genElement('div', { class: 'errorMessage' }, [
    genElement('div', { class: 'content' }, ['Error!']),
  ]);
  nextButton.addEventListener('click', moveCurrentRound);

  root().innerHTML = '';
  root().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  controls.prepend(nextButton);
};

const showMessageVictory = (levelSix = false) => {
  if (levelSix) console.log('level 6');
  const nextButton = genElement('button', { class: 'nextButton' }, ['Next']);
  const message = genElement('div', { class: 'victoryMessage' }, [
    genElement('div', { class: 'content' }, [
      levelSix ? 'You won!!!' : 'You passed the round!',
    ]),
  ]);
  if (!levelSix) nextButton.addEventListener('click', moveNextRound);

  root().innerHTML = '';
  root().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  if (!levelSix) controls.prepend(nextButton);
};

const moveCurrentRound = () => {
  // root().innerHTML = '';
  variables.toggleRepeat = false;
  // genLayout();
  toggleButtonStart();
  startGame(true);
};
const moveNextRound = () => {
  // root().innerHTML = '';
  variables.toggleRepeat = false;
  variables.currentRound += 1;
  genLayout();
  toggleButtonStart();
  startGame();
};

const setValueOnInput = (value) => {
  const keyboardSymbols = keyboardByLevel[variables.valueLevel];
  if (keyboardSymbols.includes(value)) {
    getInput().setAttribute('value', `${getInput().value}${value}`);
  }
};

// console.log('e', e);
