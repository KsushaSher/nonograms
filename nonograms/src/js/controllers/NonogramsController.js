import { NonogramsModel } from '../models/NonogramsModel';
import { NonogramsViews } from '../views/NonogramsViews';

export class NonogramsController {
  constructor() {
    this.model = new NonogramsModel();
    this.view = new NonogramsViews();
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.render();
  }

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.view.renderGameField(this.model.level);
  };
}
