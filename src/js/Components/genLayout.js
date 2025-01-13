import { genElement } from './genElement';
import { genLevel } from './genLevel';
import { GAME_ROOT, NUMBERS } from '../constants';
import { startGame, startNewGame } from '../startGame';
import { variables } from '../variables';
import { repeatSequence } from '../repeatSequence';
import { genKeyboard } from './genKeyboard';

export const genLayout = () => {
  GAME_ROOT.innerHTML = '';
  const buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
    'New Game',
  ]);
  const header = genElement('header', { class: 'header' }, [
    buttonNewGame,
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
      genElement('div', { class: 'keyboard', id: 'keyboard' }, genKeyboard()),
      genElement('div', { class: 'controls' }, [buttonStart, buttonRepeat]),
    ]),
  ]);

  GAME_ROOT.append(header, main);

  buttonNewGame.addEventListener('click', startNewGame);
  buttonStart.addEventListener('click', () => startGame());
  buttonRepeat.addEventListener('click', repeatSequence);
};
