import { findKeys } from './findElements';
import { variables } from './variables';

export const showSymbols = (randomArray) => {
  variables.randomArrayByRound = randomArray;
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
        }, 3000);
      }, index * 3000);
    });
  });
  console.log('randomArray:', randomArray);
  return promise;
};
