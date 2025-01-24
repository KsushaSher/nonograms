import { genElement } from '../utils/genElement';

export class NonogramsViews {
  constructor() {
    this.root = document.getElementsByTagName('body')[0];
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);

    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonStart,
      this.buttonRandom,
    ]);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.genLevel(),
    ]);

    this.buttonStart = genElement('button', { class: 'buttonStart' }, [
      'start game',
    ]);
    this.buttonNewGame = genElement('button', { class: 'buttonStart' }, [
      'start game',
    ]);
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'random game',
    ]);
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'random game',
    ]);
  }

  render() {
    this.root.append(this.button);
  }
}
