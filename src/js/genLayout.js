import { genElement } from './genElement';
import { genLevel } from './genLevel';
import { GAME_ROOT, NUMBERS } from './constants';
import { startGame } from './startGame';
import { genKey } from './genKey';
import { variables } from './variables';
import { repeatSequence } from './repeatSequence';

export const genLayout = () => {
  GAME_ROOT.innerHTML = '';
  const header = genElement('header', { class: 'header' }, [
    genElement('button', { class: 'buttonNewGame' }, ['New Game']),
    genElement('div', { class: 'gameParameters' }, [
      genLevel(),
      genElement(
        'div',
        { class: 'round', data_round: variables.currentRound },
        [`Round: ${variables.currentRound}/5`]
      ),
    ]),
  ]);

  const buttonStart = genElement('button', { class: 'buttonStart' }, ['Start']);
  const buttonRepeat = genElement(
    'button',
    { class: 'buttonRepeat', disabled: variables.toggleRepeat },
    ['Repeat the sequence']
  );

  const main = genElement('main', { class: 'main' }, [
    genElement('section', { class: 'content' }, [
      genElement('div', { class: 'inputWrapper' }, [
        genElement('input', { class: 'input', readonly: 'readonly' }),
        genElement('div', { class: 'wrapperMessage' }),
      ]),
      genElement('div', { class: 'keyboard', id: 'keyboard' }, [
        genElement('div', { class: 'keyboardNum' }, NUMBERS.map(genKey)),
      ]),
      genElement('div', { class: 'controls' }, [buttonStart, buttonRepeat]),
    ]),
  ]);

  GAME_ROOT.append(header, main);

  buttonStart.addEventListener('click', startGame);
  buttonRepeat.addEventListener('click', repeatSequence);
};
