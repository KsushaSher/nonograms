import { LEVELS } from '../constants';
import { genElement } from '../utils/genElement';

export class NonogramsViews {
  constructor(model) {
    this.model = model;
    this.root = document.getElementsByTagName('body')[0];
    this.buttonStart = genElement('button', { class: 'buttonStart' }, [
      'Start game',
    ]);
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'Random game',
    ]);
    this.buttonReset = genElement('button', { class: 'buttonReset' }, [
      'Reset game',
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
      this.genSelectTemplate(),
    ]);
    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonStart,
      this.buttonRandom,
      this.buttonReset,
    ]);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = genElement('main', { class: 'main' }, [
      this.genGameField(this.model),
    ]);
  }

  genSelectTemplate() {
    const templates = Object.values(this.model.getTemplatesByLevel());
    return genElement(
      'select',
      { class: 'template' },
      templates.map((item, index) =>
        genElement(
          'option',
          { value: item.name, ...(index === 0 && { selected: true }) },
          [item.name]
        )
      )
    );
  }

  genGameField() {
    const { level, template } = this.model;
    const { fillColumnHints, fillRowHints } = this.model.getHints(template);
    const arrToElement = (arr, className) => {
      return genElement(
        'div',
        { class: className },
        arr.map((item) => genElement('div', { class: 'cell' }, [item]))
      );
    };

    const empty = genElement('div', { class: 'empty' }, []);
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
      empty,
      cHints,
      rHints,
      field,
    ]);
  }

  doActiveCell([row, col]) {
    const cell = this.main.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.toggle('active');
    cell.classList.remove('close');
  }

  closeCell([row, col]) {
    const cell = this.main.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.toggle('close');
    cell.classList.remove('active');
  }

  renderSelectTemplate() {
    this.selectTemplate.innerHTML = '';
    this.selectTemplate.append('Template: ', this.genSelectTemplate());
  }

  renderGameField() {
    this.main.innerHTML = '';
    this.main.append(this.genGameField());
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
