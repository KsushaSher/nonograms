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
      alert('error');
      showMessageError();
    } else if (
      userChars.length === randomChars.length &&
      userChar === randomChars[index]
    ) {
      showMessageVictory();
      alert('Victory');
    }
  });
};

const showMessageError = () => {};
const showMessageVictory = () => {};

const setValueOnInput = (value) => {
  getInput().setAttribute('value', `${getInput().value}${value}`);
};
const clearValueOnInput = (value) => {
  getInput().setAttribute('value', `${getInput().value}${value}`);
};

// console.log('e', e);
