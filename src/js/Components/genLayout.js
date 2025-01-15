import { genElement } from './genElement';
import { genLevel } from './genLevel';
import { GAME_ROOT } from '../constants';
import { startGame, startNewGame } from '../startGame';
import { genKeyboard } from './genKeyboard';

export const genLayout = () => {
  GAME_ROOT.innerHTML = '';
  const buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
    'New Game',
  ]);
  const header = genElement('header', { class: 'header' }, [
    buttonNewGame,
    genElement('div', { class: 'gameParameters' }, [genLevel()]),
  ]);

  const buttonStart = genElement('button', { class: 'buttonStart' }, ['Start']);

  const main = genElement('main', { class: 'main' }, [
    genElement('div', { class: 'inputWrapper' }, [
      genElement('div', { class: 'wrapperMessage' }),
    ]),
    genElement('div', { class: 'keyboard', id: 'keyboard' }, genKeyboard()),
    genElement('div', { class: 'controls' }, [buttonStart]),
  ]);

  GAME_ROOT.append(header, main);

  buttonNewGame.addEventListener('click', startNewGame);
  buttonStart.addEventListener('click', () => startGame());
};
