import { LEVELS } from '../constants';
import { genElement } from '../genElement';

export const selectLevel = () => {
  let level = genElement('div', { class: 'level-wrapper' }, [
    genElement('label', { class: 'levelLabel' }, [
      'Level: ',
      genElement('select', { id: 'level', class: 'level' }, [
        genElement('option', { value: LEVELS.easy, class: 'levelItem' }, [
          LEVELS.easy,
        ]),
        genElement('option', { value: LEVELS.medium, class: 'levelItem' }, [
          LEVELS.medium,
        ]),
        genElement('option', { value: LEVELS.hard, class: 'levelItem' }, [
          LEVELS.hard,
        ]),
      ]),
    ]),
  ]);

  return level;
};
