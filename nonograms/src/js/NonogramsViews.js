import { LEVELS } from './constants';
import { genElement } from './utils/genElement';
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
    this.buttonContinue = genElement(
      'button',
      {
        class: 'buttonContinue',
        ...(!this.model.savedGameLS && { disabled: true }),
      },
      ['Continue last game']
    );
    this.buttonSolution = genElement('button', { class: 'buttonSolution' }, [
      'Solution',
    ]);
    this.buttonScoreTable = genElement(
      'button',
      { class: 'buttonScoreTable' },
      []
    );
    this.selectLevel = genElement('label', { class: 'levelLabel' }, [
      'Level: ',
      this.genLevel(),
    ]);
    this.selectTemplate = genElement('label', { class: 'templateLabel' }, [
      'Template: ',
      this.genOptionsSelectTemplate(),
    ]);
    this.buttonTheme = genElement('button', { class: 'buttonTheme' }, []);
    this.leftSide = genElement('div', { class: 'leftSide' }, [
      genElement('h1', { class: 'title' }, ['NONOGRAMS']),
    ]);
    this.buttonVolume = genElement('button', { class: 'buttonVolume' }, []);
    this.rightSide = genElement('div', { class: 'rightSide' }, [
      this.buttonTheme,
      this.buttonScoreTable,
      this.buttonVolume,
    ]);
    this.stopWatch = genElement('div', { class: 'stopWatch' }, ['']);

    this.wrapperField = genElement('div', { class: 'wrapperField' }, [
      this.genGameField(),
    ]);
    this.buttonReset = genElement(
      'button',
      {
        class: 'buttonReset',
        ...(!this.model.gameStarted && { disabled: true }),
      },
      ['Reset game']
    );
    this.buttonSaveGame = genElement(
      'button',
      {
        class: 'buttonSaveGame',
        ...(!this.model.gameStarted && { disabled: true }),
      },
      ['Save game']
    );
    this.menu = genElement('aside', { class: 'menu' }, [
      genElement('p', { class: 'settings' }, [
        genElement('h2', { class: 'titleSettings' }, ['Game settings:']),
        genElement('div', { class: 'buttonsSettingsMenu' }, [
          this.selectLevel,
          this.selectTemplate,
        ]),
      ]),
      genElement('div', { class: 'buttonsMenu' }, [
        this.buttonSaveGame,
        this.buttonContinue,
      ]),
      this.buttonRandom,
    ]);
    this.wrapperNewButtons = genElement('div', { class: 'wrapperNewButtons' }, [
      this.buttonReset,
      this.buttonSolution,
    ]);
    this.header = genElement('header', { class: 'header' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = genElement('main', { class: 'main' }, [
      this.wrapperField,
      this.stopWatch,
      this.wrapperNewButtons,
    ]);
    this.root.append(this.modalRoot, this.header, this.menu, this.main);
  }

  changeVolume() {
    this.model.volume
      ? this.buttonVolume.classList.remove('off')
      : this.buttonVolume.classList.add('off');
  }

  addThemeForBody() {
    this.model.themeLS === 'darkTheme' &&
      document.documentElement.setAttribute('data-theme', 'dark');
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

  renderStopWatch() {
    this.stopWatch.innerHTML = '';
    this.genStopWatch();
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

  renderContinueButton() {
    //изменить название
    this.model.savedGameLS
      ? this.buttonContinue.removeAttribute('disabled')
      : this.buttonContinue.setAttribute('disabled');
  }

  doActiveSaveGameAndReset(active = false) {
    this.model.gameStarted
      ? this.buttonSaveGame.removeAttribute('disabled')
      : this.buttonSaveGame.setAttribute('disabled', 'true');

    if (!this.model.gameStarted && !this.model.gameFinished) {
      this.buttonReset.setAttribute('disabled', 'true');
    } else {
      this.buttonReset.removeAttribute('disabled');
    }
    if (active) this.buttonReset.removeAttribute('disabled');
  }

  renderGameField() {
    this.wrapperField.innerHTML = '';
    this.wrapperField.append(this.genGameField());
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
    console.log('dataFromTable', dataFromTable);
    if (!dataFromTable.length) {
      return genElement('div', { class: 'text' }, [
        "You haven't solved any games",
      ]);
    }
    const sortDataFromTable = dataFromTable
      .slice()
      .sort(
        (a, b) =>
          +a.time.slice(0, 2) * 60 +
          +a.time.slice(3) -
          (+b.time.slice(0, 2) * 60 + +b.time.slice(3))
      );

    const getKey = (value) =>
      Object.keys(LEVELS).find((key) => LEVELS[key] == value);

    const genTableData = () => {
      return sortDataFromTable.map((item) => {
        return genElement('tr', { class: 'bodyRow' }, [
          genElement('td', { class: 'td' }, [item.title]),
          genElement('td', { class: 'td' }, [getKey(item.level)]),
          genElement('td', { class: 'td' }, [item.time]),
        ]);
      });
    };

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
