import { LETTERS, LEVELS, NUMBERS } from './constants';
import { genElement } from './genElement';
import { genKey } from './genKey';

export const changeLevel = (event) => {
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
  } else if (valueLevel === LEVELS.medium) {
    keyboardRoot.append(wrapperKeyboardLetter);
  } else if (valueLevel === LEVELS.hard) {
    keyboardRoot.append(wrapperKeyboardNum, wrapperKeyboardLetter);
  }
};
