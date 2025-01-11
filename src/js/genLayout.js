import { genElement } from './genElement';
import { genLevel } from './genLevel';
import { genButtonNewGame } from './genButtonNewGame';
import { GAME_ROOT, NUMBERS } from './constants';
import { genKey } from './genKey';

export const genLayout = () => {
  const header = genElement('header', { class: 'header' }, [
    genButtonNewGame(),
    genElement('div', { class: 'game-parameters' }, [genLevel()]),
  ]);
  const main = genElement('main', { class: 'main' }, [
    genElement('section', { class: 'content' }, [
      genElement('div', { class: 'inputWrapper' }, [
        genElement('input', { class: 'input' }),
      ]),
      genElement('div', { class: 'keyboard', id: 'keyboard' }, [
        genElement('div', { class: 'keyboardNum' }, NUMBERS.map(genKey)),
      ]),
      genElement('div', { class: 'controls' }, []),
    ]),
  ]);

  GAME_ROOT.append(header, main);
};
