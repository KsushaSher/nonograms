import { genElement } from '../utils/genElement';

export class NonogramsViews {
  LEVELS = { easy: 5, medium: 10, hard: 15 };
  constructor() {
    this.root = document.getElementsByTagName('body')[0];

    // this.buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
    //   'new game',
    // ]);
    this.buttonStart = genElement('button', { class: 'buttonStart' }, [
      'start game',
    ]);

    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'random game',
    ]);

    this.selectLevel = genElement('div', { class: 'level-wrapper' }, [
      genElement('label', { class: 'levelLabel' }, [
        'Level: ',
        genElement('select', { class: 'level' }, [
          genElement(
            'option',
            { value: this.LEVELS.easy, class: 'levelItem', selected: true },
            ['easy']
          ),
          genElement(
            'option',
            { value: this.LEVELS.medium, class: 'levelItem' },
            ['medium']
          ),
          genElement(
            'option',
            { value: this.LEVELS.hard, class: 'levelItem' },
            ['hard']
          ),
        ]),
      ]),
    ]);

    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonStart,
      this.buttonRandom,
    ]);

    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.selectLevel,
      // this.genTheme(),
      // this.genSize(),
    ]);

    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);

    this.main = genElement(
      'main',
      { class: 'main' },
      this.genGameField(this.LEVELS.easy)
    );
  }

  genGameField(level) {
    const temp = new Array(+level).fill('').map(() =>
      genElement(
        'div',
        { class: 'row' },
        new Array(+level)
          .fill('')
          .map(() => genElement('div', { class: 'cell' }, ['x']))
      )
    );
    return temp;
  }

  renderGameField(level) {
    this.main.innerHTML = '';
    this.main.append(...this.genGameField(level));
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
