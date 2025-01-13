import { LETTERS, LEVELS, NUMBERS } from '../constants';
import { variables } from '../variables';
import { genElement } from './genElement';
import { genKey } from './genKey';

export const genKeyboard = () => {
  variables.valueLevel;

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

  if (variables.valueLevel === LEVELS.easy) {
    return [wrapperKeyboardNum];
  } else if (variables.valueLevel === LEVELS.medium) {
    return [wrapperKeyboardLetter];
  } else if (variables.valueLevel === LEVELS.hard) {
    return [wrapperKeyboardNum, wrapperKeyboardLetter];
  }
};
