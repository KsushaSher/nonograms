import { genElement } from './genElement';

export const genButtonNewGame = () => {
  let buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
    'New Game',
  ]);
  return buttonNewGame;
};
