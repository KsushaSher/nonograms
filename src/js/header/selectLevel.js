import { genElement } from '../genElement';

export const selectLevel = () => {
  let level = genElement('div', { class: 'level-wrapper' }, [
    genElement('button', { id: 'levelButton', class: 'levelButton' }, [
      'Level: ',
    ]),
    genElement('div', { id: 'dropDown', class: 'dropDown' }, [
      genElement(
        'a',
        { id: 'dropDownItem', class: 'dropDownItem', href: '#' },
        ['Easy']
      ),
      genElement(
        'a',
        { id: 'dropDownItem', class: 'dropDownItem', href: '#' },
        ['Medium']
      ),
      genElement(
        'a',
        { id: 'dropDownItem', class: 'dropDownItem', href: '#' },
        ['Hard']
      ),
    ]),
  ]);

  return level;
};
