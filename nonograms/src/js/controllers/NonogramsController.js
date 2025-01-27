import { NonogramsModel } from '../models/NonogramsModel';
import { NonogramsViews } from '../views/NonogramsViews';

export class NonogramsController {
  constructor() {
    this.model = new NonogramsModel();
    this.view = new NonogramsViews(this.model);
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.selectTemplate.addEventListener('change', this.changeTemplate);
    this.view.buttonReset.addEventListener('click', this.resetGame);
    this.view.wrapperField.addEventListener('click', this.clickCell);
    this.view.wrapperField.addEventListener('click', this.startGame, {
      once: true,
    });
    this.view.wrapperField.addEventListener('contextmenu', this.rightClickCell);
    this.view.render();
  }

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.renderSelectTemplate();
  };

  changeTemplate = (event) => {
    this.model.userMatrix = this.model.resetUserMatrix();
    const template = this.model.getTemplatesByLevel()[event.target.value].value;
    this.model.template = template;
    this.view.renderGameField();
  };
  resetGame = () => {
    this.view.renderGameField();
    this.model.userMatrix = this.model.resetUserMatrix();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      const [row, col] = event.target.getAttribute('data-key').split('-');
      const current = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = current === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.view.showMessage(
          `Great! You have solved the nonogram in ${this.view.time} seconds!`
        );
        this.view.stopTimer();
      }
      // console.log('isValid', isValid);
      console.log('userMatrix', this.model.userMatrix);
      // console.log('cell', userMatrix[row][col]);
    }
  };

  startGame = () => {
    this.view.genStopWatch();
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
