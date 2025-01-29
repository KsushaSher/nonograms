import {
  LEVELS,
  TEMPLATES_EASY,
  TEMPLATES_MEDIUM,
  TEMPLATES_HARD,
} from './constants';

export class NonogramsModel {
  constructor() {
    this.level = LEVELS.easy;
    this.template = this.getFirstTemplateByLevel();
    this.userMatrix = this.resetUserMatrix(0);
    this.gameStarted = false;
    this.gameFinished = false;
  }

  getFirstTemplateByLevel() {
    if (this.level == 5) return TEMPLATES_EASY.infinity.value;
    if (this.level == 10) return TEMPLATES_MEDIUM['letter A'].value;
    if (this.level == 15) return TEMPLATES_HARD['digit 0'].value;
  }

  getTemplatesByLevel() {
    if (this.level == 5) return TEMPLATES_EASY;
    if (this.level == 10) return TEMPLATES_MEDIUM;
    if (this.level == 15) return TEMPLATES_HARD;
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

    console.log('fillRowHints', fillRowHints);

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
