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
  infinity: {
    name: 'infinity',
    value: [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 1, 0],
      [1, 0, 1, 0, 1],
      [0, 1, 0, 1, 0],
      [0, 0, 0, 0, 0],
    ],
  },
  plus: {
    name: 'plus',
    value: [
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  minus: {
    name: 'minus',
    value: [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ],
  },
  multiply: {
    name: 'multiply',
    value: [
      [1, 0, 1, 0, 1],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [1, 0, 1, 0, 1],
    ],
  },
  divide: {
    name: 'divide',
    value: [
      [0, 0, 0, 0, 1],
      [0, 0, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 0, 0],
      [1, 0, 0, 0, 0],
    ],
  },
};
const TEMPLATES_MEDIUM = {
  'letter A': {
    name: 'letter A',
    value: [
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    ],
  },
  'letter E': {
    name: 'letter E',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    ],
  },
  'letter T': {
    name: 'letter T',
    value: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
    ],
  },
  'letter L': {
    name: 'letter L',
    value: [
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
  'letter H': {
    name: 'letter H',
    value: [
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
    ],
  },
};
const TEMPLATES_HARD = {
  'digit 0': {
    name: 'digit 0',
    value: [
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  'digit 1': {
    name: 'digit 1',
    value: [
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  'digit 2': {
    name: 'digit 2',
    value: [
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  'digit 3': {
    name: 'digit 3',
    value: [
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  'digit 4': {
    name: 'digit 4',
    value: [
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
};

const LEVELS = { easy: 5, medium: 10, hard: 15 };


/***/ }),

/***/ "./nonograms/src/js/controllers/NonogramsController.js":
/*!*************************************************************!*\
  !*** ./nonograms/src/js/controllers/NonogramsController.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsController: () => (/* binding */ NonogramsController)
/* harmony export */ });
/* harmony import */ var _models_NonogramsModel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../models/NonogramsModel */ "./nonograms/src/js/models/NonogramsModel.js");
/* harmony import */ var _views_NonogramsViews__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../views/NonogramsViews */ "./nonograms/src/js/views/NonogramsViews.js");



class NonogramsController {
  constructor() {
    this.model = new _models_NonogramsModel__WEBPACK_IMPORTED_MODULE_0__.NonogramsModel();
    this.view = new _views_NonogramsViews__WEBPACK_IMPORTED_MODULE_1__.NonogramsViews(this.model);
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.selectTemplate.addEventListener('change', this.changeTemplate);
    this.view.wrapperField.addEventListener('click', this.clickCell);
    this.view.buttonReset.addEventListener('click', this.resetGame);
    this.view.wrapperField.addEventListener('contextmenu', this.rightClickCell);
    this.view.render();
  }

  resetGame = () => {
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true);
    this.view.wrapperNewButtons.innerHTML = '';
  };

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.resetGame();
    this.view.renderSelectTemplate();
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

      const [row, col] = event.target.getAttribute('data-key').split('-');
      const current = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = current === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.view.showMessage(
          `Great! You have solved the nonogram in ${this.view.time} seconds!`
        );
        this.view.stopStopWatch();
      }
      // console.log('isValid', isValid);
      console.log('userMatrix', this.model.userMatrix);
      // console.log('cell', userMatrix[row][col]);
    }
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      this.model.userMatrix[row][col] = 0;
      this.view.closeCell([row, col]);
    }
  };
}


/***/ }),

/***/ "./nonograms/src/js/models/NonogramsModel.js":
/*!***************************************************!*\
  !*** ./nonograms/src/js/models/NonogramsModel.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsModel: () => (/* binding */ NonogramsModel)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants */ "./nonograms/src/js/constants.js");


class NonogramsModel {
  constructor() {
    this.level = _constants__WEBPACK_IMPORTED_MODULE_0__.LEVELS.easy;
    this.template = this.getFirstTemplateByLevel();
    this.userMatrix = this.resetUserMatrix(0);
    this.gameStarted = false;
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

  getFirstTemplateByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY.infinity.value;
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM['letter A'].value;
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD['digit 0'].value;
  }

  getTemplatesByLevel() {
    if (this.level == 5) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_EASY;
    if (this.level == 10) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_MEDIUM;
    if (this.level == 15) return _constants__WEBPACK_IMPORTED_MODULE_0__.TEMPLATES_HARD;
  }

  checkUserInput() {
    const clearUserMatrix = this.userMatrix.map((arr) => {
      return arr.map((item) => {
        if (item === 1) {
          return item;
        }
        return 0;
      });
    });
    return clearUserMatrix.flat().join('') === this.template.flat().join('');
  }
}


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

/***/ "./nonograms/src/js/views/NonogramsViews.js":
/*!**************************************************!*\
  !*** ./nonograms/src/js/views/NonogramsViews.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NonogramsViews: () => (/* binding */ NonogramsViews)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants */ "./nonograms/src/js/constants.js");
/* harmony import */ var _utils_genElement__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/genElement */ "./nonograms/src/js/utils/genElement.js");



class NonogramsViews {
  constructor(model) {
    this.model = model;
    this.timer = null;
    this.time = '';
    this.root = document.getElementsByTagName('body')[0];
    this.buttonRandom = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'randomGame' }, [
      'Random game',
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
      this.genSelectTemplate(),
    ]);
    this.leftSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'leftSide' }, ['']);
    this.rightSide = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'rightSide' }, [
      this.selectLevel,
      this.selectTemplate,
    ]);
    this.message = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'message' }, ['']);
    this.stopWatch = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'stopWatch' }, ['']);
    this.wrapperField = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperField' }, [
      this.genGameField(this.model),
    ]);
    this.wrapperNewButtons = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'wrapperNewButtons' }, [
      '',
    ]);
    this.buttonReset = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('button', { class: 'buttonReset' }, [
      'Reset game',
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
  }

  genSelectTemplate() {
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
    const { level, template } = this.model;
    const { fillColumnHints, fillRowHints } = this.model.getHints(template);
    const arrToElement = (arr, className) => {
      return (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
        'div',
        { class: className },
        arr.map((item) => (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'cell' }, [item]))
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
    const field = (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
      'div',
      { class: 'gameField' },
      new Array(+level).fill('').map((_, i) =>
        (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)(
          'div',
          { class: 'row' },
          new Array(+level)
            .fill('')
            .map((_, j) =>
              (0,_utils_genElement__WEBPACK_IMPORTED_MODULE_1__.genElement)('div', { class: 'cell', 'data-key': `${i}-${j}` }, [])
            )
        )
      )
    );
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
    const updateStopWatch = () => {
      sec++;
      if (sec >= 60) {
        min++;
        sec = sec - 60;
      }
      const minNode = min < 10 ? '0' + min : min;
      const secNode = sec < 10 ? '0' + sec : sec;
      this.time = minNode + ':' + secNode;
      this.stopWatch.textContent = this.time;
    };
    updateStopWatch();
    this.timer = setInterval(updateStopWatch, 1000);
  }

  stopStopWatch(clear) {
    clearInterval(this.timer);
    if (clear) this.stopWatch.textContent = '';
  }

  render() {
    if (this.root) {
      this.root.append(this.header, this.main);
    }
  }
}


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
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***********************************!*\
  !*** ./nonograms/src/js/index.js ***!
  \***********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../styles/style.scss */ "./nonograms/src/styles/style.scss");
/* harmony import */ var _controllers_NonogramsController__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./controllers/NonogramsController */ "./nonograms/src/js/controllers/NonogramsController.js");



const appController = new _controllers_NonogramsController__WEBPACK_IMPORTED_MODULE_1__.NonogramsController();
appController.init();

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map