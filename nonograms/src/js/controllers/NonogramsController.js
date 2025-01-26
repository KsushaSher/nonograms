import { TEMPLATES_EASY } from '../constants';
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
    this.view.main.addEventListener('click', this.clickCell);
    this.view.render();
  }

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.model.userMatrix = this.model.createUserMatrix();
    this.view.renderGameField();
    this.view.renderSelectTemplate();
  };

  changeTemplate = (event) => {
    this.model.userMatrix = this.model.createUserMatrix();
    const template = this.model.getTemplatesByLevel()[event.target.value].value;
    console.log(event);
    this.model.template = template;
    this.view.renderGameField();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      const userMatrix = this.model.userMatrix;
      const [row, col] = event.target.getAttribute('data-key').split('-');
      userMatrix[row][col] = 1;

      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.view.showMessage('You win!');
      }

      console.log('isValid', isValid);
      console.log('userMatrix', userMatrix);
      console.log('cell', userMatrix[row][col]);
    }
  };
}
