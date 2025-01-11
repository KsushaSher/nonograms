import { arrayByLevel, NUMBERS } from './constants';

export const startGame = () => {
  const isLevel = document.querySelector('.level').getAttribute('data_id');
  const sourceArray = arrayByLevel[isLevel];
  const randomCharacterArray = sourceArray
    .slice()
    .sort(() => Math.random() - 0.5);
  const nodeList = Array.from(document.querySelectorAll('.key'));

  randomCharacterArray.forEach((item, index) => {
    const node = nodeList.find((key) => key.getAttribute('data_key') === item);
    setTimeout(() => {
      node.classList.add('activeKey');
      setTimeout(() => {
        node.classList.remove('activeKey');
      }, 1500);
    }, index * 1500); // ИЗМЕНИТЬ 1500 НА 3000!!
    console.log('node:', node);
  });

  console.log('array:', sourceArray);
  console.log('randomCharacterArray:', randomCharacterArray); //ОСТАВИТЬ!!
};
