import { arrayByLevel, NUMBERS } from './constants';

export const startGame = () => {
  const isLevel = document.querySelector('.level').getAttribute('data_id');
  let array = arrayByLevel[isLevel];
  let randomCharacterArray = array.slice().sort(() => Math.random() - 0.5);

  setInterval(() => {}, 3000);

  // showRandomChars();

  console.log('array:', array);
  console.log('randomCharacterArray:', randomCharacterArray);
};

// const showRandomChars = (array) => {
//   if (!array || !Array.isArray(array)) {
//     console.error('некорректный массив');
//     return [];
//   }

//   console.log(randomArrayChars);
//   return randomArrayChars;
// };
