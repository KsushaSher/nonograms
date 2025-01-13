import { genElement } from './Components/genElement';
import { genLayout } from './Components/genLayout';
import { showSymbols } from './showSymbols';
import { toggleButtonStart } from './startGame';
import { variables } from './variables';

const getInput = () => {
  return document.querySelector('.input');
};

export const processUserInput = () => {
  getInput().focus();
  variables.nodeList.forEach((node) => {
    node.addEventListener('click', checkReceivedValue);
  });
  document.addEventListener('keydown', checkReceivedValue);
};

const checkReceivedValue = (e) => {
  let currentValue;
  // console.log(e);

  if (e.type === 'click') {
    currentValue = e.target.getAttribute('data_key');
  } else if (e.type === 'keydown') {
    currentValue = e.key.toUpperCase();
  }
  if (!currentValue) return;

  setValueOnInput(currentValue);
  const userChars = getInput().value.split('');
  const randomChars = variables.randomCharArrayByRound;
  userChars.forEach((userChar, index) => {
    if (userChar !== randomChars[index]) {
      showMessageError();
      variables.nodeList.forEach((node) => {
        node.removeEventListener('click', checkReceivedValue);
      });
    } else if (
      userChars.length === randomChars.length &&
      userChar === randomChars[index]
    ) {
      showMessageVictory();
      variables.nodeList.forEach((node) => {
        node.removeEventListener('click', checkReceivedValue);
      });
    }
  });
};

const showMessageError = () => {
  const root = document.querySelector('.wrapperMessage');
  root.innerHTML = '';
  const message = genElement('div', { class: 'errorMessage' }, [
    genElement('button', { class: 'closeButton' }, ['×']),
    genElement('div', { class: 'content' }, ['Error!']),
    genElement('button', { class: 'nextButtonError' }, ['Next']),
  ]);
  root.append(message);
};

const showMessageVictory = () => {
  const root = document.querySelector('.wrapperMessage');
  const closeButton = genElement('button', { class: 'closeButton' }, ['×']);
  const nextButtonVictory = genElement(
    'button',
    { class: 'nextButtonVictory' },
    ['Next']
  );
  const message = genElement('div', { class: 'victoryMessage' }, [
    closeButton,
    genElement('div', { class: 'content' }, ['You passed the round!']),
  ]);

  nextButtonVictory.addEventListener('click', moveNextRound);
  //еще один обработчик
  root.innerHTML = '';
  root.append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  controls.prepend(nextButtonVictory);
};

const moveNextRound = () => {
  const root = document.querySelector('.wrapperMessage');
  root.innerHTML = '';

  // const controls = document.querySelector('.controls');
  // const buttonRepeat = document.querySelector('.buttonRepeat');
  // controls.innerHTML = '';
  // controls.append(buttonRepeat);
  variables.toggleRepeat = false;
  console.log('variables.toggleRepeat', variables.toggleRepeat);

  variables.currentRound = variables.currentRound + 1;
  genLayout();
  toggleButtonStart();
  showSymbols(variables.randomCharArrayByRound, variables.nodeList);

  // console.log('variables.currentRound ', variables.currentRound);
};

const setValueOnInput = (value) => {
  // if (Array.from(variables.nodeList).includes(value)) {
  getInput().setAttribute('value', `${getInput().value}${value}`);
  // }
};
const clearValueOnInput = (value) => {
  getInput().setAttribute('value', `${getInput().value}${value}`);
};

// console.log('e', e);
