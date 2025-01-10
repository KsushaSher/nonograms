import '../styles/style.scss';
import { genLayout } from './header/genLayout';

console.log('hello');

window.onload = function () {
  genLayout();
};

const getLevel = () => {
  const level = document.getElementById('level').value;
  return level;
};
