import { TEMPLATES_EASY } from '../constants';
import { NonogramsModel } from '../models/NonogramsModel';
import { NonogramsViews } from '../views/NonogramsViews';

export class NonogramsController {
  constructor() {
    this.model = new NonogramsModel();
    this.view = new NonogramsViews();
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.selectTemplate.addEventListener('change', this.changeTemplate);
    this.view.render();
  }

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.view.renderGameField(this.model);
  };
  changeTemplate = (event) => {
    this.model.template = TEMPLATES_EASY[event.target.value].value;
    this.view.renderGameField(this.model);
  };
}
