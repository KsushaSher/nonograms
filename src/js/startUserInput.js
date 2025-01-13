import { disabledInput } from './changePageInteraction';
import { genElement } from './Components/genElement';
import { genLayout } from './Components/genLayout';
import { keyboardByLevel } from './constants';
import {
  findInput,
  findKeys,
  findRepeat,
  findRootMessage,
} from './findElements';
import { startGame, toggleButtonStart } from './startGame';
import { variables } from './variables';

export const startUserInput = () => {
  findKeys().forEach((node) => {
    node.addEventListener('click', checkReceivedValue);
  });
  document.addEventListener('keydown', checkReceivedValue);
};

const endUserInput = () => {
  findKeys().forEach((node) => {
    node.removeEventListener('click', checkReceivedValue);
  });
  document.removeEventListener('keydown', checkReceivedValue);
};

const checkReceivedValue = (e) => {
  let currentValue;
  if (e.type === 'click') {
    currentValue = e.target.getAttribute('data_key');
  } else if (e.type === 'keydown') {
    currentValue = e.key.toUpperCase();
  }
  if (!currentValue) return;

  highlightSymbol(currentValue);

  setValueOnInput(currentValue);
  const userChars = findInput().value;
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
  const message = genElement('div', { class: 'errorMessage' }, [
    genElement('div', { class: 'content' }, ['Error!']),
  ]);
  const buttonRepeat = findRepeat();

  findRootMessage().innerHTML = '';
  findRootMessage().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  if (variables.toggleRepeat) {
    controls.prepend(buttonRepeat);
  } else {
    controls.prepend(buttonRepeat);
  }
  endUserInput();
};

const showMessageVictory = (levelSix = false) => {
  const nextButton = genElement('button', { class: 'nextButton' }, ['Next']);
  const message = genElement('div', { class: 'victoryMessage' }, [
    genElement('div', { class: 'content' }, [
      levelSix ? 'You won!!!' : 'You passed the round!',
    ]),
  ]);
  if (!levelSix) nextButton.addEventListener('click', moveNextRound);

  findRootMessage().innerHTML = '';
  findRootMessage().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  if (!levelSix) {
    controls.prepend(nextButton);
  } else {
    controls.prepend(findRepeat());
  }
  endUserInput();
};

const moveNextRound = () => {
  findRootMessage().innerHTML = '';
  variables.toggleRepeat = true;
  variables.currentRound += 1;
  genLayout();
  toggleButtonStart();
  startGame();
};

const setValueOnInput = (value) => {
  const keyboardSymbols = keyboardByLevel[variables.valueLevel];
  if (keyboardSymbols.includes(value)) {
    const input = findInput();
    input.value = `${input.value}${value}`;
  }
};

const highlightSymbol = (currentValue) => {
  let charNode = document.querySelector(`[data_key="${currentValue}"]`);
  let promise = new Promise((resolve) => {
    findKeys().forEach((item) => item.classList.remove('activeKey'));
    charNode.classList.add('activeKey');
    setTimeout(() => {
      charNode.classList.remove('activeKey');
      resolve();
    }, 400);
  });
  return promise;
};

// console.log('e', e);
