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
    this.view.render();
  }
  resetGame = () => {
    this.model.gameFinished = false;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true);
    this.view.wrapperNewButtons.innerHTML = '';
    this.view.message.innerHTML = '';
  };

  saveGame = () => {
    if (this.model.gameStarted) {
      const infoAboutGame = {
        level: this.model.level,
        template: this.model.template,
        userMatrix: this.model.userMatrix,
        gameStarted: this.model.gameStarted,
        sec: this.view.sec,
        min: this.view.min,
        time: this.view.time,
      };
      localStorage.setItem('savedGame', JSON.stringify(infoAboutGame));
      const getSavedItem = localStorage.getItem('savedGame');
      console.log('getSavedItem:', JSON.parse(getSavedItem));
    }
  };

  continueGame = () => {
    const getSavedItem = JSON.parse(localStorage.getItem('savedGame'));

    this.model.level = getSavedItem.level;
    this.model.template = getSavedItem.template;
    this.model.userMatrix = getSavedItem.userMatrix;
    this.model.gameStarted = getSavedItem.gameStarted;
    this.model.gameFinished = getSavedItem.gameFinished;
    this.view.sec = getSavedItem.sec;
    this.view.min = getSavedItem.min;
    this.view.time = getSavedItem.time;

    this.view.renderNewButtons();
    this.view.renderGameField();
    this.view.genStopWatch();
  };

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.resetGame();
    this.view.renderOptionsSelectTemplate();
  };

  changeTemplate = (event) => {
    this.model.template =
      this.model.getTemplatesByLevel()[event.target.value].value;
    this.resetGame();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      if (!this.model.gameStarted) {
        this.view.genStopWatch();
        this.view.renderNewButtons();
        this.model.gameStarted = true;
      }
      if (this.model.gameFinished) {
        return;
      }

      this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      const currentCell = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = currentCell === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.model.gameFinished = true;
        this.playAudioWin();
        this.view.showMessage(
          `Great! You have solved the nonogram in ${this.view.time} seconds!`
        );
        this.view.stopStopWatch();
      }
      console.log('userMatrix', this.model.userMatrix);
    }
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      // const currentCell = this.model.userMatrix[row][col];
      // this.model.userMatrix[row][col] = currentCell === 1 ? 0 : 1;
      this.model.userMatrix[row][col] = 'x';
      this.view.closeCell([row, col]);
    }
    console.log('userMatrix', this.model.userMatrix);
  };

  playAudioClick() {
    const createdAudioClick = new Audio(_assets_audio_knopka_klik_mp3__WEBPACK_IMPORTED_MODULE_2__);
    createdAudioClick.play();
  }
  playAudioWin() {
    const createdAudioWin = new Audio(_assets_audio_zvuk_pobedyi_mp3__WEBPACK_IMPORTED_MODULE_3__);
    createdAudioWin.play();
  }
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
  }

  getFirstTemplateByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY.sharp.value;
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM['design 1'].value;
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD['smiley 1'].value;
  }

  getTemplatesByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY;
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM;
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD;
  }
  getHints() {
    const template = this.template;
    const columnHints = [];
    const rowHints = [];
    //iterate columns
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
    //iterate rows
    for (let i = 0; i < template.length; i++) {
      const arrayRowHints = [];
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
    return clearUserMatrix.flat().join(',') === this.template.flat().join(',');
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



class NonogramsViews {
  constructor(model) {
    this.sec = 0;
    this.min = 0;
    this.model = model;
    this.timer = null;
    this.time = '00:00';
    this.root = document.getElementsByTagName('body')[0];
    this.buttonRandom = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'randomGame' }, [
      'Random game',
    ]);
    this.buttonContinue = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonContinue' }, [
      'Continue last game',
    ]);
    this.selectLevel = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('label', { class: 'levelLabel' }, [
      'Level: ',
      (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('select', { class: 'level' }, [
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('option', { value: _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS.easy, selected: true }, ['easy']),
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('option', { value: _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS.medium }, ['medium']),
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('option', { value: _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS.hard }, ['hard']),
      ]),
    ]);
    this.selectTemplate = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('label', { class: 'templateLabel' }, [
      'Template: ',
      this.genOptionsSelectTemplate(),
    ]);
    this.leftSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'leftSide' }, [
      this.buttonRandom,
      this.buttonContinue,
    ]);
    this.rightSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'rightSide' }, [
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.message = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'message' }, ['']);
    this.stopWatch = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'stopWatch' }, ['']);
    this.wrapperField = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperField' }, [
      this.genGameField(),
    ]);
    this.wrapperNewButtons = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperNewButtons' }, [
      '',
    ]);
    this.buttonReset = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonReset' }, [
      'Reset game',
    ]);
    this.buttonSaveGame = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonSaveGame' }, [
      'Save game',
    ]);
    this.header = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'headerWrapper' }, [
      this.leftSide,
      this.rightSide,
    ]);
    this.main = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('main', { class: 'main' }, [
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
    return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'select',
      { class: 'template' },
      templates.map((item, index) =>
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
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
        // console.log('userMatrix:', userMatrix);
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


/***/ }),

/***/ "./nonograms/src/js/constants.js":
/*!***************************************!*\
  !*** ./nonograms/src/js/constants.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LEVELS: () => (/* binding */ LEVELS),
/* harmony export */   TEMPLATES_EASY: () => (/* binding */ TEMPLATES_EASY),
/* harmony export */   TEMPLATES_HARD: () => (/* binding */ TEMPLATES_HARD),
/* harmony export */   TEMPLATES_MEDIUM: () => (/* binding */ TEMPLATES_MEDIUM)
/* harmony export */ });
const TEMPLATES_EASY = {
  sharp: {
    name: 'sharp',
    value: [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 0, 1, 0],
    ],
  },
  percent: {
    name: 'percent',
    value: [
      [1, 1, 0, 0, 1],
      [1, 1, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 1, 1],
      [1, 0, 0, 1, 1],
    ],
  },
  snowflake: {
    name: 'snowflake',
    value: [
      [1, 0, 1, 0, 1],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [1, 0, 1, 0, 1],
    ],
  },
  rhombus: {
    name: 'rhombus',
    value: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  snake: {
    name: 'snake',
    value: [
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1],
    ],
  },
};
const TEMPLATES_MEDIUM = {
  'design 1': {
    name: 'design 1',
    value: [
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
      [1, 1, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 1, 1],
      [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
    ],
  },
  'design 2': {
    name: 'design 2',
    value: [
      [0, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 1, 0, 0, 1, 1, 1],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [1, 1, 1, 0, 0, 1, 0, 1, 1, 0],
      [1, 1, 1, 0, 0, 1, 0, 1, 1, 0],
      [1, 1, 1, 0, 0, 1, 0, 0, 0, 0],
    ],
  },
  'design 3': {
    name: 'design 3',
    value: [
      [0, 0, 0, 1, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 1, 0, 0, 0],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
    ],
  },
  'design 4': {
    name: 'design 4',
    value: [
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
    ],
  },
  'design 5': {
    name: 'design 5',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 0, 0, 0, 0, 0, 0, 1],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 1],
      [0, 0, 0, 1, 1, 0, 0, 1, 0, 1],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 1, 1, 0, 0, 1],
      [0, 0, 1, 0, 0, 0, 1, 1, 0, 1],
      [0, 0, 1, 1, 0, 0, 0, 1, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    ],
  },
};
const TEMPLATES_HARD = {
  'smiley 1': {
    name: 'smiley 1',
    value: [
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0],
      [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    ],
  },
  'smiley 2': {
    name: 'smiley 2',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      [1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1],
      [1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
  'smiley 3': {
    name: 'smiley 3',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
  'smiley 4': {
    name: 'smiley 4',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
  'smiley 5': {
    name: 'smiley 5',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1],
      [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
};

const LEVELS = { easy: 5, medium: 10, hard: 15 };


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