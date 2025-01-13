import { genElement } from './Components/genElement';
import { genKey } from './Components/genKey';
import { genKeyboard } from './Components/genKeyboard';
import { LETTERS, LEVELS, NUMBERS } from './constants';
import { variables } from './variables';

export const changeLevel = (event) => {
  variables.valueLevel = event.target.value;
  const keyboardRoot = document.getElementById('keyboard');
  keyboardRoot.innerHTML = '';
  keyboardRoot.append(...genKeyboard());
};
