import { genElement } from '../genElement';
import { selectLevel } from './selectLevel';
import { genButtonNewGame } from './genButtonNewGame';

export const genHeader = () => {
  const GAME_ROOT = document.getElementsByTagName('body')[0];

  let pageLayout = () =>
    genElement('header', { class: 'header' }, [
      genElement('div', { class: 'new-game' }, [genButtonNewGame()]),
      genElement('div', { class: 'game-parameters' }, [selectLevel()]),
    ]);

  GAME_ROOT.append(pageLayout());
};
