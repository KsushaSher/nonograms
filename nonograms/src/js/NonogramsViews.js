import { LEVELS } from './constants';
import { genElement } from './utils/genElement';

export class NonogramsViews {
  constructor(model) {
    this.sec = 0;
    this.min = 0;
    this.model = model;
    this.timer = null;
    this.time = '00:00';
    this.root = document.getElementsByTagName('body')[0];
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'Random game',
    ]);
    this.buttonContinue = genElement('button', { class: 'buttonContinue' }, [
      'Continue last game',
    ]);
    this.selectLevel = genElement('label', { class: 'levelLabel' }, [
      'Level: ',
      genElement('select', { class: 'level' }, [
        genElement('option', { value: LEVELS.easy, selected: true }, ['easy']),
        genElement('option', { value: LEVELS.medium }, ['medium']),
        genElement('option', { value: LEVELS.hard }, ['hard']),
      ]),
    ]);
    this.selectTemplate = genElement('label', { class: 'templateLabel' }, [
      'Template: ',
      this.genOptionsSelectTemplate(),
    ]);
    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonRandom,
      this.buttonContinue,
    ]);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.message = genElement('div', { class: 'message' }, ['']);
    this.stopWatch = genElement('div', { class: 'stopWatch' }, ['']);
    this.wrapperField = genElement('div', { class: 'wrapperField' }, [
      this.genGameField(),
    ]);
    this.wrapperNewButtons = genElement('div', { class: 'wrapperNewButtons' }, [
      '',
    ]);
    this.buttonReset = genElement('button', { class: 'buttonReset' }, [
      'Reset game',
    ]);
    this.buttonSaveGame = genElement('button', { class: 'buttonSaveGame' }, [
      'Save game',
    ]);
    this.header = genElement('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = genElement('main', { class: 'main' }, [
      this.wrapperNewButtons,
      this.message,
      this.wrapperField,
      this.stopWatch,
    ]);
  }

  renderNewButtons() {
    this.wrapperNewButtons.innerHTML = '';
    this.wrapperNewButtons.append(this.buttonReset);
    this.wrapperNewButtons.append(this.buttonSaveGame);
  }

  genOptionsSelectTemplate() {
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
    const level = this.model.level;
    const { fillColumnHints, fillRowHints } = this.model.getHints();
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

    const genMatrixNode = () => {
      const contentCell = (i, j) => {
        const userMatrix = this.model.userMatrix;
        // console.log('userMatrix:', userMatrix);
        if (userMatrix[i][j] == 1) {
          return 'active';
        } else if (userMatrix[i][j] === 'x') {
          return 'close';
        } else {
          return '';
        }
      };

      const playingField = genElement(
        'div',
        { class: 'gameField' },
        new Array(+level).fill('').map((_, i) =>
          genElement(
            'div',
            { class: 'row' },
            new Array(+level).fill('').map((_, j) =>
              genElement(
                'div',
                {
                  class: `cell ${contentCell(i, j)}`,
                  'data-key': `${i}-${j}`,
                },
                []
              )
            )
          )
        )
      );
      return playingField;
    };
    const field = genMatrixNode();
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

  showMessage(message) {
    this.message.innerHTML = '';
    this.message.append(message);
  }

  genStopWatch() {
    this.stopWatch.textContent = this.time;

    const updateStopWatch = () => {
      this.sec++;
      if (this.sec >= 60) {
        this.min++;
        this.sec = this.sec - 60;
      }
      const twoDigitMin = this.min < 10 ? '0' + this.min : this.min;
      const twoDigitSec = this.sec < 10 ? '0' + this.sec : this.sec;
      this.time = twoDigitMin + ':' + twoDigitSec;
      this.stopWatch.textContent = this.time;
    };
    // if (this.sec === 0 && this.sec === 0) updateStopWatch();
    this.timer = setInterval(updateStopWatch, 1000);
  }

  stopStopWatch(clear) {
    clearInterval(this.timer);
    this.sec = 0;
    this.min = 0;
    if (clear) {
      this.stopWatch.innerHTML = '';
    }
  }

  renderOptionsSelectTemplate() {
    this.selectTemplate.innerHTML = '';
    this.selectTemplate.append('Template: ', this.genOptionsSelectTemplate());
  }

  renderGameField() {
    this.wrapperField.innerHTML = '';
    this.wrapperField.append(this.genGameField());
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
