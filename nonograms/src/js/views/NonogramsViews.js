import { LEVELS, TEMPLATES_EASY } from '../constants';
import { genElement } from '../utils/genElement';

export class NonogramsViews {
  constructor(model) {
    this.model = model;
    this.root = document.getElementsByTagName('body')[0];
    this.buttonStart = genElement('button', { class: 'buttonStart' }, [
      'start game',
    ]);
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'random game',
    ]);
    this.selectLevel = genElement('label', { class: 'levelLabel' }, [
      'Level: ',
      genElement('select', { class: 'level' }, [
        genElement('option', { value: LEVELS.easy, selected: true }, ['easy']),
        genElement('option', { value: LEVELS.medium }, ['medium']),
        genElement('option', { value: LEVELS.hard }, ['hard']),
      ]),
    ]);
    this.selectTemplate = genElement('label', { class: 'levelLabel' }, [
      'Template: ',
      genElement('select', { class: 'template' }, [
        genElement(
          'option',
          { value: TEMPLATES_EASY.infinity.name, selected: true },
          [TEMPLATES_EASY.infinity.name]
        ),
        genElement('option', { value: TEMPLATES_EASY.plus.name }, [
          TEMPLATES_EASY.plus.name,
        ]),
        genElement('option', { value: TEMPLATES_EASY.minus.name }, [
          TEMPLATES_EASY.minus.name,
        ]),
        genElement('option', { value: TEMPLATES_EASY.t.name }, [
          TEMPLATES_EASY.t.name,
        ]),
        genElement('option', { value: TEMPLATES_EASY.k.name }, [
          TEMPLATES_EASY.k.name,
        ]),
      ]),
    ]);
    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonStart,
      this.buttonRandom,
    ]);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.gameField = this.genGameField(this.model);
    this.main = genElement('main', { class: 'main' }, [this.gameField]);
  }

  genGameField({ level, template }) {
    const { fillColumnHints, fillRowHints } = this.model.genHints(template);
    const arrToElement = (arr, className) => {
      return genElement(
        'div',
        { class: className },
        arr.map((item) => genElement('div', { class: 'cell' }, [item]))
      );
    };

    const cHints = genElement(
      'div',
      { class: 'colHints' },
      fillColumnHints.map((item) => arrToElement(item, 'colHint'))
    );
    const rHints = genElement(
      'div',
      { class: 'rowHints' },
      fillRowHints.map((item) => arrToElement(item, 'rowHint'))
    );

    const field = genElement(
      'div',
      { class: 'gameField' },
      new Array(+level).fill('').map((_, i) =>
        genElement(
          'div',
          { class: 'row' },
          new Array(+level)
            .fill('')
            .map((_, j) =>
              genElement('div', { class: 'cell', 'data-key': `${i}-${j}` }, [])
            )
        )
      )
    );
    return genElement('div', { class: 'wrapperField' }, [
      cHints,
      rHints,
      field,
    ]);
  }

  doActiveCell([row, col]) {
    const cell = this.main.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.add('active');
  }

  renderGameField(model) {
    this.main.innerHTML = '';
    this.main.append(this.genGameField(model));
  }
  showMessage(message) {
    this.main.prepend(genElement('div', { class: 'message' }, [message]));
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
