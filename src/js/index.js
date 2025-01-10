import '../styles/style.scss';
import { closeDropDownOnClickOutside } from './dropDownMenu';
import { genHeader } from './header/genHeader';

console.log('hello');

window.onload = function () {
  genHeader();
  closeDropDownOnClickOutside();
};
