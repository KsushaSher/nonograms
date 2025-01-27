import { genKeyboard } from './Components/genKeyboard';
import { variables } from './variables';

export const changeLevel = (event) => {
  variables.valueLevel = event.target.value;
  const keyboardRoot = document.getElementById('keyboard');
  keyboardRoot.innerHTML = '';
  keyboardRoot.append(...genKeyboard());
};
