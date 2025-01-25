import { LEVELS, TEMPLATES_EASY } from '../constants';

export class NonogramsModel {
  constructor() {
    this.level = LEVELS.easy;
    this.template = TEMPLATES_EASY.infinity.value;
    this.userMatrix = createUserMatrix(this.level, 0);
  }
}

const createUserMatrix = (level, fillValue = null) => {
  return Array.from({ length: level }, () =>
    Array.from({ length: level }, () => fillValue)
  );
};
