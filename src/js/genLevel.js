import { changeLevel } from './changeLevel';
import { LEVELS } from './constants';
import { genElement } from './genElement';

export const genLevel = () => {
  const select = genElement(
    'select',
    { id: 'level', class: 'level', data_id: '1' },
    [
      genElement('option', { value: LEVELS.easy, class: 'levelItem' }, [
        LEVELS.easy,
      ]),
      genElement('option', { value: LEVELS.medium, class: 'levelItem' }, [
        LEVELS.medium,
      ]),
      genElement('option', { value: LEVELS.hard, class: 'levelItem' }, [
        LEVELS.hard,
      ]),
    ]
  );

  let level = genElement('div', { class: 'level-wrapper' }, [
    genElement('label', { class: 'levelLabel' }, ['Level: ', select]),
  ]);

  select.addEventListener('change', changeLevel);

  return level;
};
