import '../styles/style.scss';
import { dropDown, closeDropDownOnClickOutside } from './drop-down_menu';

console.log('hello');

window.onload = function () {
  GAME_ROOT.append(pageLayout());
  const element = document.getElementById('levelBtn');
  debugger;
  element?.addEventListener('click', dropDown);
  closeDropDownOnClickOutside();
};

const GAME_ROOT = document.getElementsByTagName('body')[0];

const genElement = (tag, attrs = {}, children) => {
  const element = document.createElement(tag);
  for (const key in attrs) element.setAttribute(key, attrs[key]);
  if (children && Array.isArray(children)) element.append(...children);
  return element;
};

const pageLayout = () =>
  genElement('header', { class: 'header' }, [
    genElement('div', { class: 'new-game' }, [
      genElement('button', { name: 'button' }, ['New Game']),
    ]),
    genElement('div', { class: 'game-parameters' }, [
      genElement('div', { class: 'level-wrapper' }, [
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
      ]),
    ]),
  ]);
