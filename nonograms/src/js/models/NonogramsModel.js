import { LEVELS, TEMPLATES_EASY } from '../constants';

export class NonogramsModel {
  constructor() {
    this.level = LEVELS.easy;
    this.template = TEMPLATES_EASY.infinity.value;
    this.userMatrix = this.createUserMatrix(this.level, 0);
  }

  genHints() {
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

  createUserMatrix = (level, fillValue = null) => {
    return Array.from({ length: level }, () =>
      Array.from({ length: level }, () => fillValue)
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

    return clearUserMatrix.flat().join('') === this.template.flat().join('');
  }
}
