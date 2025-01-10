import { LETTERS, LEVELS, NUMBERS } from './constants';
import { genKey } from './genKey';

export const changeLevel = (event) => {
  const valueLevel = event.target.value;
  const keyboard = document.getElementById('keyboard');

  keyboard.innerHTML = '';
  if (valueLevel === LEVELS.easy) {
    keyboard.append(...NUMBERS.map(genKey));
  } else if (valueLevel === LEVELS.medium) {
    keyboard.append(...LETTERS.map(genKey));
  } else if (valueLevel === LEVELS.hard) {
    keyboard.append(...[...NUMBERS, ...LETTERS].map(genKey));
  }
};
