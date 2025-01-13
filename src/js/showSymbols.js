import { findKeys } from './findElements';
import { variables } from './variables';

export const showSymbols = (randomArray) => {
  variables.randomArrayByRound = randomArray; // перезаписать перемешанный arr для repeat
  let promise = new Promise((resolve) => {
    randomArray.forEach((item, index) => {
      const node = Array.from(findKeys()).find(
        (key) => key.getAttribute('data_key') === item
      );
      setTimeout(() => {
        node.classList.add('activeKey');
        setTimeout(() => {
          node.classList.remove('activeKey');
          if (index === randomArray.length - 1) {
            resolve();
          }
        }, 400);
      }, index * 400); // ИЗМЕНИТЬ 1500 НА 3000!!
    });
  });
  console.log('randomArray:', randomArray); // НЕ УДАЛЯТЬ!
  return promise;
};
