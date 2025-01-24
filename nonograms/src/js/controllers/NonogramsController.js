import { NonogramsModel } from '../models/NonogramsModel';
import { NonogramsViews } from '../views/NonogramsViews';

export class NonogramsController {
  constructor() {
    this.model = new NonogramsModel();
    this.view = new NonogramsViews();
  }

  init() {
    this.view.render();
  }
}
