import {
  LEVELS,
  TEMPLATES_EASY,
  TEMPLATES_MEDIUM,
  TEMPLATES_HARD,
  LS_KEY_SCORE_TABLE,
  LS_KEY_THEME,
  LS_KEY_SAVED_GAME,
} from './constants';

export class NonogramsModel {
  constructor() {
    this.level = LEVELS.easy;
    this.template = this.getFirstTemplateByLevel();
    this.userMatrix = this.resetUserMatrix(0);
    this.gameStarted = false;
    this.gameFinished = false;
    this.tableLS = JSON.parse(localStorage.getItem(LS_KEY_SCORE_TABLE) || '[]');
    this.themeLS = localStorage.getItem(LS_KEY_THEME);
    this.savedGameLS = JSON.parse(localStorage.getItem(LS_KEY_SAVED_GAME));
  }

  getFirstTemplateByLevel() {
    if (this.level == 5) return TEMPLATES_EASY[0];
    if (this.level == 10) return TEMPLATES_MEDIUM[0];
    if (this.level == 15) return TEMPLATES_HARD[0];
  }

  getTemplatesByLevel() {
    if (this.level == 5) return TEMPLATES_EASY;
    if (this.level == 10) return TEMPLATES_MEDIUM;
    if (this.level == 15) return TEMPLATES_HARD;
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
    const levels = Object.values(LEVELS);
    const randomLevel = levels.slice().sort(() => Math.random() - 0.5)[0];
    return randomLevel;
  }
  genRandomTemplate() {
    const templatesByLevel = this.getTemplatesByLevel();
    const randomTemplate = templatesByLevel
      .slice()
      .sort(() => Math.random() - 0.5)[0];
    console.log('randomTemplate:', randomTemplate);
    return randomTemplate;
  }
}
