import { genElement } from './genElement';
import { variables } from './variables';

const getInput = () => {
  return document.querySelector('.input');
};

export const processUserInput = () => {
  getInput().focus();
  variables.nodeList.forEach((node) => {
    node.addEventListener('click', checkReceivedValue);
  });
};

const checkReceivedValue = (e) => {
  let currentValue = e.target.getAttribute('data_key');
  setValueOnInput(currentValue);
  const userChars = getInput().value.split('');
  const randomChars = variables.randomCharArrayByRound;
  userChars.forEach((userChar, index) => {
    if (userChar !== randomChars[index]) {
      showMessageError();
    } else if (
      userChars.length === randomChars.length &&
      userChar === randomChars[index]
    ) {
      showMessageVictory();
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
  root.innerHTML = '';
  const message = genElement('div', { class: 'victoryMessage' }, [
    genElement('button', { class: 'closeButton' }, ['×']),
    genElement('div', { class: 'content' }, ['You passed the round!']),
    genElement('button', { class: 'nextButtonVictory' }, ['Next']),
  ]);
  root.append(message);
};

const setValueOnInput = (value) => {
  getInput().setAttribute('value', `${getInput().value}${value}`);
};
const clearValueOnInput = (value) => {
  getInput().setAttribute('value', `${getInput().value}${value}`);
};

// console.log('e', e);
