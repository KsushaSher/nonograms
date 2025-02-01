import { LEVELS } from './constants';
import { genElement } from './utils/genElement';
import imgSun from '../assets/images/svg/sun.svg';
import imgMoon from '../assets/images/svg/moon.svg';
import { Modal } from './Modal';

export class NonogramsViews {
  constructor(model) {
    this.sec = 0;
    this.min = 0;
    this.model = model;
    this.timer = null;
    this.time = '00:00';
    this.root = document.getElementsByTagName('body')[0];
    this.modalRoot = genElement('div', { class: 'modalRoot' }, []);
    this.modal = new Modal(this.modalRoot);
    this.buttonRandom = genElement('button', { class: 'randomGame' }, [
      'Random game',
    ]);
    this.buttonContinue = genElement('button', { class: 'buttonContinue' }, [
      'Continue last game',
    ]);
    this.buttonSolution = genElement('button', { class: 'buttonContinue' }, [
      'Solution',
    ]);
    this.buttonScoreTable = genElement(
      'button',
      { class: 'buttonScoreTable' },
      ['Score table']
    );
    this.selectLevel = genElement('label', { class: 'levelLabel' }, [
      'Level: ',
      this.genLevel(),
    ]);
    this.selectTemplate = genElement('label', { class: 'templateLabel' }, [
      'Template: ',
      this.genOptionsSelectTemplate(),
    ]);
    this.buttonTheme = genElement('div', { class: 'wrapperTheme' }, [
      this.genButtonTheme(),
    ]);
    this.leftSide = genElement('div', { class: 'leftSide' }, [
      this.buttonRandom,
      this.buttonContinue,
      this.buttonSolution,
      this.buttonScoreTable,
    ]);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.buttonTheme,
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.message = genElement('div', { class: 'message' }, ['']);
    this.stopWatch = genElement('div', { class: 'stopWatch' }, ['']);
    this.wrapperField = genElement('div', { class: 'wrapperField' }, [
      this.genGameField(),
    ]);
    this.buttonReset = genElement('button', { class: 'buttonReset' }, [
      'Reset game',
    ]);
    this.buttonSaveGame = genElement('button', { class: 'buttonSaveGame' }, [
      'Save game',
    ]);
    this.wrapperNewButtons = genElement('div', { class: 'wrapperNewButtons' }, [
      this.buttonReset,
      this.buttonSaveGame,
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
    this.root.append(this.modalRoot);
  }

  genButtonTheme() {
    const nodeDark = genElement('div', { class: 'theme themeDark' }, [
      genElement('img', {
        src: imgMoon,
        alt: 'dark theme',
        width: '30px',
        height: '30px',
      }),
    ]);
    const nodeLight = genElement('div', { class: 'theme themeLight' }, [
      genElement('img', {
        src: imgSun,
        alt: 'light theme',
        width: '30px',
        height: '30px',
      }),
    ]);

    return localStorage.getItem('theme') === 'darkTheme' ? nodeDark : nodeLight;
  }

  addThemeForBody() {
    localStorage.getItem('theme') === 'darkTheme' &&
      this.root.classList.add(localStorage.getItem('theme'));
  }

  addThemeForButton() {
    if (localStorage.getItem('theme') === 'darkTheme') {
      this.buttonTheme.classList.remove('themeLight');
      this.buttonTheme.classList.add('themeDark');
    } else {
      this.buttonTheme.classList.remove('themeDark');
      this.buttonTheme.classList.add('themeLight');
    }
  }

  genLevel() {
    return genElement(
      'select',
      {
        class: 'level',
      },
      Object.keys(LEVELS).map((key) =>
        genElement(
          'option',
          {
            value: LEVELS[key],
            ...(this.model.level == LEVELS[key] && { selected: 'selected' }),
          },
          [key]
        )
      )
    );
  }

  genOptionsSelectTemplate() {
    const templates = this.model.getTemplatesByLevel();
    return genElement(
      'select',
      { class: 'template' },
      templates.map((item) =>
        genElement(
          'option',
          {
            value: item.name,
            ...(this.model.template.name === item.name && {
              selected: 'selected',
            }),
          },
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
        arr.map((item) => genElement('div', { class: 'cellHint' }, [item]))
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
      // console.log('playingField:', playingField);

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

  renderOptionsSelectLevel() {
    this.selectLevel.innerHTML = '';
    this.selectLevel.append('Level: ', this.genLevel());
  }

  renderOptionsSelectTemplate() {
    this.selectTemplate.innerHTML = '';
    this.selectTemplate.append('Template: ', this.genOptionsSelectTemplate());
  }

  renderGameField() {
    this.wrapperField.innerHTML = '';
    this.wrapperField.append(this.genGameField());
  }

  renderButtonTheme() {
    this.buttonTheme.innerHTML = '';
    this.buttonTheme.append(this.genButtonTheme());
  }

  genWinMessageModalContent() {
    return genElement('div', { class: 'contentModal' }, [
      `Great! You have solved the nonogram in ${this.time} seconds!`,
    ]);
  }

  renderMessageModal() {
    this.modal.open('Congratulations!', this.genWinMessageModalContent());
  }
  genScoreTableModalContent() {
    const dataFromTable = this.model.tableLS;
    const sortDataFromTable = dataFromTable
      .slice()
      .sort(
        (a, b) =>
          b.time.slice(0, 2) +
          b.time.slice(3) -
          (a.time.slice(0, 2) + a.time.slice(3))
      );
    console.log('sortDataFromTable', sortDataFromTable);

    const genTableData = () => {
      return sortDataFromTable.map((item, index) => {
        return genElement('tr', { class: 'bodyRow' }, [
          genElement('td', { class: 'td' }, [item.title]),
          genElement('td', { class: 'td' }, [item.level]),
          genElement('td', { class: 'td' }, [item.time]),
        ]);
      });
    };
    // const genTableData = () => {
    //   return sortDataFromTable.map((item, index) => {
    //     return genElement('tr', { class: 'bodyRow' }, [
    //       ...Object.values(item).map((item) => {
    //         console.log(item);

    //         return genElement('td', { class: 'td' }, [item]);
    //       }),
    //     ]);
    //   });
    // };

    const table = genElement('table', { class: 'table' }, [
      genElement('thead', { class: 'thead' }, [
        genElement('tr', { class: 'headerRow' }, [
          genElement('th', { class: 'th' }, ['title']),
          genElement('th', { class: 'th' }, ['level']),
          genElement('th', { class: 'th' }, ['time']),
        ]),
      ]),
      genElement('tbody', { class: 'tbody' }, genTableData()),
    ]);

    return genElement('div', { class: 'contentModal' }, [table]);
  }

  renderScoreTableModal() {
    this.modal.open('Score table:', this.genScoreTableModalContent());
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}
