import { genElement } from '../genElement';

export const genButtonNewGame = () => {
  let buttonNewGame = genElement('button', { name: 'button' }, ['New Game']);
  return buttonNewGame;
};
