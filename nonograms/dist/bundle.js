/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./nonograms/src/styles/style.scss":
/*!*****************************************!*\
  !*** ./nonograms/src/styles/style.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./nonograms/src/js/Modal.js":
/*!***********************************!*\
  !*** ./nonograms/src/js/Modal.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Modal: () => (/* binding */ Modal)
/* harmony export */ });
/* harmony import */ var _utils_genElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils/genElement */ "./nonograms/src/js/utils/genElement.js");


class Modal {
  constructor(rootModal) {
    this.root = document.getElementsByTagName('body')[0];
    this.rootModal = rootModal;
  }

  genModal(title, content) {
    const closeButton = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_0__.genElement)('button', { class: 'buttonCloseModal' }, [
      'OK',
    ]);
    closeButton.addEventListener('click', this.close);
    const modal = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_0__.genElement)('div', { class: 'wrapperModal' }, [
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_0__.genElement)('div', { class: 'modal' }, [
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_0__.genElement)('h3', { class: 'modalTitle' }, [title]),
        content,
        closeButton,
      ]),
    ]);
    return modal;
  }

  open(title, content) {
    const modal = this.genModal(title, content);
    this.rootModal.append(modal);
    this.root.classList.toggle('.noScroll');
    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('wrapperModal')) {
        this.close();
      }
    });
  }

  close = () => {
    this.root.classList.toggle('.noScroll');
    this.rootModal.innerHTML = '';
  };
}


/***/ }),

/***/ "./nonograms/src/js/NonogramsController.js":
/*!*************************************************!*\
  !*** ./nonograms/src/js/NonogramsController.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsController: () => (/* binding */ NonogramsController)
/* harmony export */ });
/* harmony import */ var _NonogramsModel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./NonogramsModel */ "./nonograms/src/js/NonogramsModel.js");
/* harmony import */ var _NonogramsViews__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./NonogramsViews */ "./nonograms/src/js/NonogramsViews.js");
/* harmony import */ var _assets_audio_knopka_klik_mp3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../assets/audio/knopka-klik.mp3 */ "./nonograms/src/assets/audio/knopka-klik.mp3");
/* harmony import */ var _assets_audio_zvuk_pobedyi_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../assets/audio/zvuk-pobedyi.mp3 */ "./nonograms/src/assets/audio/zvuk-pobedyi.mp3");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants */ "./nonograms/src/js/constants.js");






class NonogramsController {
  constructor() {
    this.model = new _NonogramsModel__WEBPACK_IMPORTED_MODULE_0__.NonogramsModel();
    this.view = new _NonogramsViews__WEBPACK_IMPORTED_MODULE_1__.NonogramsViews(this.model);
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.selectTemplate.addEventListener('change', this.changeTemplate);
    this.view.wrapperField.addEventListener('click', this.clickCell);
    this.view.wrapperField.addEventListener('contextmenu', this.rightClickCell);
    this.view.buttonReset.addEventListener('click', this.resetGame);
    this.view.buttonSaveGame.addEventListener('click', this.saveGame);
    this.view.buttonContinue.addEventListener('click', this.continueGame);
    this.view.buttonRandom.addEventListener('click', this.selectRandomGame);
    this.view.buttonTheme.addEventListener('click', this.changeTheme);
    this.view.buttonSolution.addEventListener('click', this.showSolution);
    this.view.buttonScoreTable.addEventListener('click', this.showScoreTable);
    this.view.buttonVolume.addEventListener('click', this.offVolume);
    this.view.render();
    this.view.addThemeForBody();
  }
  offVolume = () => {
    this.model.volume
      ? (this.model.volume = false)
      : (this.model.volume = true);

    this.view.changeVolume();
  };

  showScoreTable = () => {
    this.view.renderScoreTableModal();
  };

  showSolution = () => {
    this.model.gameFinished = true;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.template.value;
    this.view.renderGameField();
    this.view.stopStopWatch(true); //
    this.view.doActiveSaveGameAndReset();
    // this.view.time = '00:00';
  };

  changeTheme = () => {
    const hasAttribute = document.documentElement.hasAttribute('data-theme');
    if (hasAttribute) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(_constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_THEME, '');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(_constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_THEME, 'darkTheme');
    }
    this.model.themeLS = localStorage.getItem(_constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_THEME);
  };

  resetGame = () => {
    this.model.gameFinished = false;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true); //
    this.view.time = '00:00';
    this.view.doActiveSaveGameAndReset();
  };

  saveGame = () => {
    if (this.model.gameStarted) {
      const infoAboutGame = {
        level: this.model.level,
        template: this.model.template,
        userMatrix: this.model.userMatrix,
        // gameStarted: this.model.gameStarted, // убрать
        sec: this.view.sec,
        min: this.view.min,
        time: this.view.time,
      };
      localStorage.setItem(_constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_SAVED_GAME, JSON.stringify(infoAboutGame));
      this.model.savedGameLS = JSON.parse(
        localStorage.getItem(_constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_SAVED_GAME)
      );
      this.view.renderContinueButton();
    }
  };

  continueGame = () => {
    this.model.gameStarted = false;
    this.view.stopStopWatch(true);
    const getSavedItem = this.model.savedGameLS;
    this.model.level = +getSavedItem.level;
    this.model.template = getSavedItem.template;
    this.model.userMatrix = JSON.parse(JSON.stringify(getSavedItem.userMatrix));
    this.view.sec = getSavedItem.sec;
    this.view.min = getSavedItem.min;
    this.view.time = getSavedItem.time;

    this.model.gameFinished = false;

    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
    this.view.renderGameField();

    this.view.doActiveSaveGameAndReset(true);
  };

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.resetGame();
    this.view.renderOptionsSelectTemplate();
  };

  changeTemplate = (event) => {
    const templates = this.model.getTemplatesByLevel();
    const template = templates.find((item) => item.name === event.target.value);
    this.model.template = template;
    this.resetGame();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      if (this.model.gameFinished) {
        return;
      }
      if (!this.model.gameStarted) {
        this.view.renderStopWatch();
        this.model.gameStarted = true;
      }
      this.model.volume && this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      const currentCell = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = currentCell === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.win();
      }
      this.view.doActiveSaveGameAndReset();
    }
  };

  win = () => {
    this.model.gameStarted = false;
    this.model.gameFinished = true;
    this.model.volume && this.playAudioWin();
    this.view.renderMessageModal();
    this.view.stopStopWatch();
    this.view.doActiveSaveGameAndReset(); //
    const infoAboutWinGame = {
      title: this.model.template.name,
      level: this.model.level,
      time: this.view.time,
    };
    this.model.tableLS.unshift(infoAboutWinGame);
    this.model.tableLS.length > 5 && this.model.tableLS.pop();
    localStorage.setItem(
      _constants__WEBPACK_IMPORTED_MODULE_4__.LS_KEY_SCORE_TABLE,
      JSON.stringify(this.model.tableLS)
    );
    this.model.time = '00:00';
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      this.model.volume && this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      this.model.userMatrix[row][col] = 'x';
      this.view.closeCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.win();
      }
    }
  };

  playAudioClick() {
    const createdAudioClick = new Audio(_assets_audio_knopka_klik_mp3__WEBPACK_IMPORTED_MODULE_2__);
    createdAudioClick.play();
  }
  playAudioWin() {
    const createdAudioWin = new Audio(_assets_audio_zvuk_pobedyi_mp3__WEBPACK_IMPORTED_MODULE_3__);
    createdAudioWin.play();
  }
  selectRandomGame = () => {
    this.model.level = this.model.genRandomLevel();
    this.model.template = this.model.genRandomTemplate();
    this.model.userMatrix = this.model.resetUserMatrix();

    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
    this.view.renderGameField();
  };
}


/***/ }),

/***/ "./nonograms/src/js/NonogramsModel.js":
/*!********************************************!*\
  !*** ./nonograms/src/js/NonogramsModel.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsModel: () => (/* binding */ NonogramsModel)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ "./nonograms/src/js/constants.js");


class NonogramsModel {
  constructor() {
    this.level = _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS.easy;
    this.template = this.getFirstTemplateByLevel();
    this.userMatrix = this.resetUserMatrix(0);
    this.gameStarted = false;
    this.gameFinished = false;
    this.volume = true;
    this.tableLS = JSON.parse(localStorage.getItem(_constants__WEBPACK_IMPORTED_MODULE_0__.LS_KEY_SCORE_TABLE) || '[]');
    this.themeLS = localStorage.getItem(_constants__WEBPACK_IMPORTED_MODULE_0__.LS_KEY_THEME);
    this.savedGameLS = JSON.parse(localStorage.getItem(_constants__WEBPACK_IMPORTED_MODULE_0__.LS_KEY_SAVED_GAME));
  }

  getFirstTemplateByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY[0];
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM[0];
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD[0];
  }

  getTemplatesByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY;
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM;
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD;
  }
  getHints() {
    const templateValue = this.template.value;
    const columnHints = [];
    const rowHints = [];
    //iterate columns
    for (let i = 0; i < templateValue[0].length; i++) {
      const arrayColumnHints = [];
      let sum = 0;
      for (let j = 0; j < templateValue.length; j++) {
        if (templateValue[j][i] === 1) {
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
    //iterate rows
    for (let i = 0; i < templateValue.length; i++) {
      const arrayRowHints = [];
      let sum = 0;
      for (let j = 0; j < templateValue[i].length; j++) {
        if (templateValue[i][j] === 1) {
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
    const biggestColumn = columnHints
      .slice()
      .sort((a, b) => b.length - a.length)[0].length;
    const biggestRow = rowHints
      .slice()
      .sort((a, b) => b.length - a.length)[0].length;

    const fillArr = (item, max) =>
      item.length === max
        ? item
        : new Array(max - item.length).fill('').concat(...item);

    const fillColumnHints = columnHints.map((i) => fillArr(i, biggestColumn));
    const fillRowHints = rowHints.map((i) => fillArr(i, biggestRow));
    return { fillColumnHints, fillRowHints };
  }

  resetUserMatrix = (fillValue = 0) => {
    return Array.from({ length: this.level }, () =>
      Array.from({ length: this.level }, () => fillValue)
    );
  };

  checkUserInput() {
    const clearUserMatrix = this.userMatrix.map((arr) => {
      return arr.map((item) => {
        if (item === 1) {
          return item;
        }
        return 0;
      });
    });
    return (
      clearUserMatrix.flat().join(',') === this.template.value.flat().join(',')
    );
  }

  genRandomLevel() {
    const levels = Object.values(_constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS);
    const randomLevel = levels.slice().sort(() => Math.random() - 0.5)[0];
    return randomLevel;
  }
  genRandomTemplate() {
    const templatesByLevel = this.getTemplatesByLevel();
    const randomTemplate = templatesByLevel
      .slice()
      .sort(() => Math.random() - 0.5)[0];
    return randomTemplate;
  }
}


/***/ }),

/***/ "./nonograms/src/js/NonogramsViews.js":
/*!********************************************!*\
  !*** ./nonograms/src/js/NonogramsViews.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsViews: () => (/* binding */ NonogramsViews)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ "./nonograms/src/js/constants.js");
/* harmony import */ var _utils_genElement__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils/genElement */ "./nonograms/src/js/utils/genElement.js");
/* harmony import */ var _Modal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Modal */ "./nonograms/src/js/Modal.js");




class NonogramsViews {
  constructor(model) {
    this.sec = 0;
    this.min = 0;
    this.model = model;
    this.timer = null;
    this.time = '00:00';
    this.root = document.getElementsByTagName('body')[0];
    this.modalRoot = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'modalRoot' }, []);
    this.modal = new _Modal__WEBPACK_IMPORTED_MODULE_2__.Modal(this.modalRoot);
    this.buttonRandom = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'randomGame' }, [
      'Random game',
    ]);
    this.buttonContinue = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'button',
      {
        class: 'buttonContinue',
        ...(!this.model.savedGameLS && { disabled: true }),
      },
      ['Continue last game']
    );
    this.buttonSolution = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonSolution' }, [
      'Solution',
    ]);
    this.buttonScoreTable = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'button',
      { class: 'buttonScoreTable' },
      []
    );
    this.selectLevel = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('label', { class: 'levelLabel' }, [
      'Level: ',
      this.genLevel(),
    ]);
    this.selectTemplate = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('label', { class: 'templateLabel' }, [
      'Template: ',
      this.genOptionsSelectTemplate(),
    ]);
    this.buttonTheme = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonTheme' }, []);
    this.leftSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'leftSide' }, [
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('h1', { class: 'title' }, ['NONOGRAMS']),
    ]);
    this.buttonVolume = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonVolume' }, []);
    this.rightSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'rightSide' }, [
      this.buttonTheme,
      this.buttonScoreTable,
      this.buttonVolume,
    ]);
    this.stopWatch = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'stopWatch' }, ['']);

    this.wrapperField = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperField' }, [
      this.genGameField(),
    ]);
    this.buttonReset = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'button',
      {
        class: 'buttonReset',
        ...(!this.model.gameStarted && { disabled: true }),
      },
      ['Reset game']
    );
    this.buttonSaveGame = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'button',
      {
        class: 'buttonSaveGame',
        ...(!this.model.gameStarted && { disabled: true }),
      },
      ['Save game']
    );
    this.menu = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('aside', { class: 'menu' }, [
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('p', { class: 'settings' }, [
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('h2', { class: 'titleSettings' }, ['Game settings:']),
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'buttonsSettingsMenu' }, [
          this.selectLevel,
          this.selectTemplate,
        ]),
      ]),
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'buttonsMenu' }, [
        this.buttonSaveGame,
        this.buttonContinue,
      ]),
      this.buttonRandom,
    ]);
    this.wrapperNewButtons = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperNewButtons' }, [
      this.buttonReset,
      this.buttonSolution,
    ]);
    this.header = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('header', { class: 'header' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('main', { class: 'main' }, [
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
    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'select',
      {
        class: 'level',
      },
      Object.keys(_constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS).map((key) =>
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
          'option',
          {
            value: _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS[key],
            ...(this.model.level == _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS[key] && { selected: 'selected' }),
          },
          [key]
        )
      )
    );
  }

  genOptionsSelectTemplate() {
    const templates = this.model.getTemplatesByLevel();
    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'select',
      { class: 'template' },
      templates.map((item) =>
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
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
      return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
        'div',
        { class: className },
        arr.map((item) => (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'cellHint' }, [item]))
      );
    };

    const empty = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'empty' }, []);
    const cHints = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'div',
      { class: 'colHints' },
      fillColumnHints.map((item) => arrToElement(item, 'colHint'))
    );
    const rHints = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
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

      const playingField = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
        'div',
        { class: 'gameField' },
        new Array(+level).fill('').map((_, i) =>
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
            'div',
            { class: 'row' },
            new Array(+level).fill('').map((_, j) =>
              (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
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
    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'field' }, [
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
    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'contentModal' }, [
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
      return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'text' }, [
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
      Object.keys(_constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS).find((key) => _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS[key] == value);

    const genTableData = () => {
      return sortDataFromTable.map((item) => {
        return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('tr', { class: 'bodyRow' }, [
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('td', { class: 'td' }, [item.title]),
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('td', { class: 'td' }, [getKey(item.level)]),
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('td', { class: 'td' }, [item.time]),
        ]);
      });
    };

    const table = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('table', { class: 'table' }, [
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('thead', { class: 'thead' }, [
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('tr', { class: 'headerRow' }, [
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('th', { class: 'th' }, ['title']),
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('th', { class: 'th' }, ['level']),
          (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('th', { class: 'th' }, ['time']),
        ]),
      ]),
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('tbody', { class: 'tbody' }, genTableData()),
    ]);

    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'contentModal' }, [table]);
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


/***/ }),

/***/ "./nonograms/src/js/constants.js":
/*!***************************************!*\
  !*** ./nonograms/src/js/constants.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ALL_TEMPLATES: () => (/* binding */ ALL_TEMPLATES),
/* harmony export */   LEVELS: () => (/* binding */ LEVELS),
/* harmony export */   LS_KEY_SAVED_GAME: () => (/* binding */ LS_KEY_SAVED_GAME),
/* harmony export */   LS_KEY_SCORE_TABLE: () => (/* binding */ LS_KEY_SCORE_TABLE),
/* harmony export */   LS_KEY_THEME: () => (/* binding */ LS_KEY_THEME),
/* harmony export */   TEMPLATES_EASY: () => (/* binding */ TEMPLATES_EASY),
/* harmony export */   TEMPLATES_HARD: () => (/* binding */ TEMPLATES_HARD),
/* harmony export */   TEMPLATES_MEDIUM: () => (/* binding */ TEMPLATES_MEDIUM)
/* harmony export */ });
const TEMPLATES_EASY = [
  {
    name: 'boomerang',
    value: [
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0],
      [1, 0, 0, 0, 0],
      [1, 0, 0, 0, 0],
      [1, 0, 0, 0, 0],
    ],
  },
  {
    name: 'snake',
    value: [
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1],
    ],
  },
  {
    name: 'snowflake',
    value: [
      [1, 0, 1, 0, 1],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [1, 0, 1, 0, 1],
    ],
  },
  {
    name: 'rhombus',
    value: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  {
    name: 'castle',
    value: [
      [1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 1, 0, 1, 0],
      [0, 1, 1, 1, 0],
    ],
  },
];
const TEMPLATES_MEDIUM = [
  {
    name: 'cross',
    value: [
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
    ],
  },
  {
    name: 'percent',
    value: [
      [0, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 1, 0, 0, 1, 1, 1],
      [0, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 1, 0, 0, 1, 1, 1],
      [1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 1, 0, 0, 0, 0],
      [1, 1, 1, 0, 0, 1, 0, 1, 1, 0],
      [1, 1, 1, 0, 0, 1, 0, 1, 1, 0],
      [1, 1, 1, 0, 0, 1, 0, 0, 0, 0],
    ],
  },
  {
    name: 'flag',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'chess',
    value: [
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
    ],
  },
  {
    name: 'yin yang',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 0, 0, 0, 1],
      [0, 0, 1, 1, 1, 1, 0, 0, 0, 1],
      [0, 0, 0, 1, 1, 1, 0, 0, 0, 1],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [0, 1, 1, 1, 0, 0, 0, 1, 1, 1],
      [0, 1, 1, 1, 0, 0, 0, 0, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    ],
  },
];
const TEMPLATES_HARD = [
  {
    name: 'fork',
    value: [
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'star',
    value: [
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
      [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1],
      [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'at',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    ],
  },
  {
    name: 'scull',
    value: [
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
    ],
  },
  {
    name: 'mario',
    value: [
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
      [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    ],
  },
];

const ALL_TEMPLATES = [
  ...TEMPLATES_EASY,
  ...TEMPLATES_MEDIUM,
  ...TEMPLATES_HARD,
];

const LEVELS = { easy: 5, medium: 10, hard: 15 };

const LS_KEY_SCORE_TABLE = 'scoreTable';
const LS_KEY_THEME = 'theme';
const LS_KEY_SAVED_GAME = 'savedGame';


/***/ }),

/***/ "./nonograms/src/js/utils/genElement.js":
/*!**********************************************!*\
  !*** ./nonograms/src/js/utils/genElement.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   genElement: () => (/* binding */ genElement)
/* harmony export */ });
const genElement = (tag, attrs = {}, children) => {
  const element = document.createElement(tag);
  for (const key in attrs) element.setAttribute(key, attrs[key]);
  if (children && Array.isArray(children)) element.append(...children);
  return element;
};


/***/ }),

/***/ "./nonograms/src/assets/audio/knopka-klik.mp3":
/*!****************************************************!*\
  !*** ./nonograms/src/assets/audio/knopka-klik.mp3 ***!
  \****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "b5019d8922e512168984.mp3";

/***/ }),

/***/ "./nonograms/src/assets/audio/zvuk-pobedyi.mp3":
/*!*****************************************************!*\
  !*** ./nonograms/src/assets/audio/zvuk-pobedyi.mp3 ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "6e1f7ceff265ea7fe037.mp3";

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***********************************!*\
  !*** ./nonograms/src/js/index.js ***!
  \***********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../styles/style.scss */ "./nonograms/src/styles/style.scss");
/* harmony import */ var _NonogramsController__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./NonogramsController */ "./nonograms/src/js/NonogramsController.js");



const appController = new _NonogramsController__WEBPACK_IMPORTED_MODULE_1__.NonogramsController();
appController.init();

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map