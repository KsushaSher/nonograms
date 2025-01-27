import { LEVELS } from '../constants';
import { genElement } from '../utils/genElement';

export class NonogramsViews {
  constructor(model) {
    this.model = model;
    this.timer = null;
    this.time = '';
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
    this.message = genElement('div', { class: 'message' }, ['']);
    this.stopWatch = genElement('div', { class: 'stopWatch' }, ['']);
    this.wrapperField = genElement('div', { class: 'wrapperField' }, [
      this.genGameField(this.model),
    ]);
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = genElement('main', { class: 'main' }, [
      this.message,
      this.wrapperField,
      this.stopWatch,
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
    return genElement('div', { class: 'field' }, [
      empty,
      cHints,
      rHints,
      field,
    ]);
  }

  doActiveCell([row, col]) {
    const cell = this.wrapperField.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.toggle('active');
    cell.classList.remove('close');
  }

  closeCell([row, col]) {
    const cell = this.wrapperField.querySelector(`[data-key="${row}-${col}"]`);
    cell.classList.toggle('close');
    cell.classList.remove('active');
  }

  renderSelectTemplate() {
    this.selectTemplate.innerHTML = '';
    this.selectTemplate.append('Template: ', this.genSelectTemplate());
  }

  renderGameField() {
    this.wrapperField.innerHTML = '';
    this.wrapperField.append(this.genGameField());
  }
  showMessage(message) {
    this.message.innerHTML = '';
    this.message.append(message);
  }
  genStopWatch() {
    let sec = 0;
    let min = 0;
    const runningStopWatch = this.stopWatch;
    const updateStopWatch = () => {
      sec++;
      if (sec >= 60) {
        min++;
        sec = sec - 60;
      }
      const minNode = min < 10 ? '0' + min : min;
      const secNode = sec < 10 ? '0' + sec : sec;
      this.time = minNode + ':' + secNode;
      runningStopWatch.textContent = this.time;
    };
    updateStopWatch();
    this.timer = setInterval(updateStopWatch, 1000);
  }
  stopTimer() {
    clearInterval(this.timer);
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
