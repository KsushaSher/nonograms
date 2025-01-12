import { keyboardByLevel, NUMBERS } from './constants';

const getButtons = () =>
  document.querySelectorAll(
    '.buttonStart, .buttonNewGame, .level, .buttonStart, .buttonRepeat, .input'
  );

export const startGame = () => {
  const isLevel = document.querySelector('.level').getAttribute('data_id');
  const isRound = document.querySelector('.round').getAttribute('data_round');
  const sourceArray = keyboardByLevel[isLevel];
  const randomCharArray = sourceArray.slice().sort(() => Math.random() - 0.5);
  const randomCharArrayByRound = randomCharArray.slice(0, isRound * 2);
  const nodeList = Array.from(document.querySelectorAll('.key'));

  blockUserInput();
  showSymbols(randomCharArrayByRound, nodeList).then(() => {
    unblockUserInput();
  });

  console.log('randomCharArrayByRound:', randomCharArrayByRound); // НЕ УДАЛЯТЬ!
};

const showSymbols = (randomCharArrayByRound, nodeList) => {
  let promise = new Promise((resolve) => {
    randomCharArrayByRound.forEach((item, index) => {
      const node = nodeList.find(
        (key) => key.getAttribute('data_key') === item
      );

      setTimeout(() => {
        node.classList.add('activeKey');
        setTimeout(() => {
          node.classList.remove('activeKey');
          if (index === randomCharArrayByRound.length - 1) {
            resolve();
          }
        }, 500);
      }, index * 500); // ИЗМЕНИТЬ 1500 НА 3000!!
    });
  });
  return promise;
};

const preventEvent = (event) => {
  event.stopPropagation();
  event.preventDefault();
};

const blockUserInput = () => {
  const buttons = getButtons();
  console.log(buttons);

  buttons.forEach((el) => {
    // el.setAttribute('disabled', 'true');
    el.disabled = true;
  });
  document.addEventListener('click', preventEvent, true);
  document.addEventListener('keydown', preventEvent, true);
};

const unblockUserInput = () => {
  const buttons = getButtons();
  buttons.forEach((el) => {
    el.disabled = false;
  });
  document.removeEventListener('click', preventEvent, true);
  document.removeEventListener('keydown', preventEvent, true);
};
