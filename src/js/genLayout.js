import { genElement } from './genElement';
import { genLevel } from './genLevel';
import { genButtonNewGame } from './genButtonNewGame';
import { GAME_ROOT, NUMBERS } from './constants';
import { startGame } from './startGame';
import { genButtonRepeat } from './genButtonRepeat';
import { genKey } from './genKey';

export const genLayout = () => {
  const header = genElement('header', { class: 'header' }, [
    genButtonNewGame(),
    genElement('div', { class: 'game-parameters' }, [genLevel()]),
  ]);

  const buttonStart = genElement('button', { class: 'buttonStart' }, ['Start']);
  const buttonRepeat = genElement('button', { class: 'buttonRepeat' }, [
    'Repeat the sequence',
  ]);

  const main = genElement('main', { class: 'main' }, [
    genElement('section', { class: 'content' }, [
      genElement('div', { class: 'inputWrapper' }, [
        genElement('input', { class: 'input' }),
      ]),
      genElement('div', { class: 'keyboard', id: 'keyboard' }, [
        genElement('div', { class: 'keyboardNum' }, NUMBERS.map(genKey)),
      ]),
      genElement('div', { class: 'controls' }, [buttonStart, buttonRepeat]),
    ]),
  ]);

  GAME_ROOT.append(header, main);

  buttonStart.addEventListener('click', startGame);
  buttonRepeat.addEventListener('click', genButtonRepeat);
};
