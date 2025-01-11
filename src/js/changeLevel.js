import { LETTERS, LEVELS, NUMBERS } from './constants';
import { genElement } from './genElement';
import { genKey } from './genKey';

export const changeLevel = (event) => {
  const select = document.querySelector('select');
  const valueLevel = event.target.value;
  const keyboardRoot = document.getElementById('keyboard');

  let wrapperKeyboardNum = genElement(
    'div',
    { class: 'keyboardNum' },
    NUMBERS.map(genKey)
  );
  let wrapperKeyboardLetter = genElement(
    'div',
    { class: 'keyboardLetter' },
    LETTERS.map(genKey)
  );

  keyboard.innerHTML = '';
  if (valueLevel === LEVELS.easy) {
    keyboardRoot.append(wrapperKeyboardNum);
    select.setAttribute('data_id', '1');
  } else if (valueLevel === LEVELS.medium) {
    keyboardRoot.append(wrapperKeyboardLetter);
    select.setAttribute('data_id', '2');
  } else if (valueLevel === LEVELS.hard) {
    keyboardRoot.append(wrapperKeyboardNum, wrapperKeyboardLetter);
    select.setAttribute('data_id', '3');
  }
};
