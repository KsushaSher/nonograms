import { LEVELS, TEMPLATES_EASY } from '../constants';

export class NonogramsModel {
  constructor() {
    this.level = LEVELS.easy;
    this.template = TEMPLATES_EASY.infinity.value;
  }
}
