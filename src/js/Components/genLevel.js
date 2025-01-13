import { changeLevel } from '../changeLevel';
import { LEVELS } from '../constants';
import { variables } from '../variables';
import { genElement } from './genElement';

export const genLevel = () => {
  const select = genElement('select', { id: 'level', class: 'level' }, [
    genElement(
      'option',
      {
        value: LEVELS.easy,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.easy && { selected: true }),
      },
      [LEVELS.easy]
    ),
    genElement(
      'option',
      {
        value: LEVELS.medium,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.medium && { selected: true }),
      },
      [LEVELS.medium]
    ),
    genElement(
      'option',
      {
        value: LEVELS.hard,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.hard && { selected: true }),
      },
      [LEVELS.hard]
    ),
  ]);

  let level = genElement('div', { class: 'level-wrapper' }, [
    genElement('label', { class: 'levelLabel' }, ['Level: ', select]),
  ]);

  select.addEventListener('change', changeLevel);

  return level;
};
