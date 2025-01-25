import { LEVELS, TEMPLATES_EASY } from '../constants';
import { genElement } from '../utils/genElement';

export class NonogramsViews {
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
      // this.genTheme(),
      // this.genSize(),
    ]);
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.gameField = this.genGameField(
      LEVELS.easy,
      TEMPLATES_EASY.infinity.value
    );
    this.main = genElement('main', { class: 'main' }, [this.gameField]);
  }

  genGameField(level, template) {
    const { columnHints, rowHints } = this.genHints(template);
    const arrToElement = (className) => (arr) =>
      genElement(
        'div',
        { class: className },
        arr.map((item) => genElement('div', { class: 'cell' }, [item]))
      );
    const cHints = genElement(
      'div',
      { class: 'colHints' },
      columnHints.map(arrToElement('columnHint'))
    );
    const rHints = genElement(
      'div',
      { class: 'rowHints' },
      rowHints.map(arrToElement('rowHint'))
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
    const cell = this.gameField.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.add('active');
  }

  genHints(template) {
    const columnHints = [];
    const rowHints = [];
    //iterate over array columns
    for (let i = 0; i < template[0].length; i++) {
      const arrayColumnHints = [];
      let sum = 0;

      for (let j = 0; j < template.length; j++) {
        if (template[j][i] === 1) {
          sum += 1;
        } else {
          if (sum > 0) {
            arrayColumnHints.push(sum);
            sum = 0;
          }
        }
      }
      if (sum > 0) {
        arrayColumnHints.push(sum);
      }
      columnHints.push(arrayColumnHints);
    }
    //iterate over array rows
    for (let i = 0; i < template.length; i++) {
      const arrayRowHints = new Array();
      let sum = 0;

      for (let j = 0; j < template[i].length; j++) {
        if (template[i][j] === 1) {
          sum += 1;
        } else {
          if (sum > 0) {
            arrayRowHints.push(sum);
            sum = 0;
          }
        }
      }
      if (sum > 0) {
        arrayRowHints.push(sum);
      }
      rowHints.push(arrayRowHints);
    }
    console.log({ columnHints, rowHints });
    return { columnHints, rowHints };
  }

  renderGameField({ level, template }) {
    this.main.innerHTML = '';
    this.main.append(this.genGameField(level, template));
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
