/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/js/Components/genElement.js
const genElement = (tag, attrs = {}, children) => {
  const element = document.createElement(tag);
  for (const key in attrs) element.setAttribute(key, attrs[key]);
  if (children && Array.isArray(children)) element.append(...children);
  return element;
};

;// ./src/js/constants.js
const GAME_ROOT = document.getElementsByTagName('body')[0];

const LEVELS = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const LETTERS = [
  'Q',
  'W',
  'E',
  'R',
  'T',
  'Y',
  'U',
  'I',
  'O',
  'P',
  'A',
  'S',
  'D',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'Z',
  'X',
  'C',
  'V',
  'B',
  'N',
  'M',
];

const keyboardByLevel = {
  [LEVELS.easy]: NUMBERS,
  [LEVELS.medium]: LETTERS,
  [LEVELS.hard]: NUMBERS.concat(LETTERS),
};

;// ./src/js/variables.js
let variables = {
  valueLevel: 'Easy',
  toggleRepeat: true,
  currentRound: 1,
  randomArrayByRound: [],
};

;// ./src/js/Components/genKey.js


const genKey = (char) => {
  const key = genElement('div', { class: 'key', data_key: char }, [char]);
  return key;
};

;// ./src/js/Components/genKeyboard.js





const genKeyboard = () => {
  variables.valueLevel;

  let wrapperKeyboardNum = genElement(
    'div',
    { class: 'keyboardNum' },
    NUMBERS.map(genKey)
  );
  let wrapperKeyboardLetter = genElement(
    'div',
    { class: 'keyboardLetter' },
    LETTERS.map(genKey)
  );

  if (variables.valueLevel === LEVELS.easy) {
    return [wrapperKeyboardNum];
  } else if (variables.valueLevel === LEVELS.medium) {
    return [wrapperKeyboardLetter];
  } else if (variables.valueLevel === LEVELS.hard) {
    return [wrapperKeyboardNum, wrapperKeyboardLetter];
  }
};

;// ./src/js/changeLevel.js



const changeLevel = (event) => {
  variables.valueLevel = event.target.value;
  const keyboardRoot = document.getElementById('keyboard');
  keyboardRoot.innerHTML = '';
  keyboardRoot.append(...genKeyboard());
};

;// ./src/js/Components/genLevel.js





const genLevel = () => {
  const select = genElement('select', { class: 'level' }, [
    genElement(
      'option',
      {
        value: LEVELS.easy,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.easy && { selected: true }),
      },
      [LEVELS.easy]
    ),
    genElement(
      'option',
      {
        value: LEVELS.medium,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.medium && { selected: true }),
      },
      [LEVELS.medium]
    ),
    genElement(
      'option',
      {
        value: LEVELS.hard,
        class: 'levelItem',
        ...(variables.valueLevel === LEVELS.hard && { selected: true }),
      },
      [LEVELS.hard]
    ),
  ]);

  let level = genElement('div', { class: 'level-wrapper' }, [
    genElement('label', { class: 'levelLabel' }, ['Level: ', select]),
  ]);
  select.addEventListener('change', changeLevel);
  return level;
};

;// ./src/js/findElements.js
const findKeys = () => document.querySelectorAll('.key');
const findRootMessage = () => document.querySelector('.wrapperMessage');
const findInputWrapper = () => document.querySelector('.inputWrapper');
const findInput = () => document.querySelector('.input');
const findSelect = () => document.querySelector('.level');
const findHeader = () => document.querySelector('.header');
const findControls = () => document.querySelector('.controls');
const findGameParameters = () =>
  document.querySelector('.gameParameters');
const findRepeat = () => document.querySelector('.buttonRepeat');
const findGetButtons = () =>
  document.querySelectorAll(
    '.buttonStart, .buttonNewGame, .buttonStart, .buttonRepeat, .input'
  );

;// ./src/js/changePageInteraction.js



const preventEvent = (event) => {
  event.stopPropagation();
  event.preventDefault();
};

const blockUserInput = () => {
  const buttons = findGetButtons();
  buttons.forEach((el) => {
    el.disabled = true;
  });
  document.addEventListener('click', preventEvent, true);
  document.addEventListener('keydown', preventEvent, true);
};

const unblockUserInput = () => {
  const buttons = findGetButtons();
  buttons.forEach((el) => {
    el.disabled = false;
  });

  if (!variables.toggleRepeat) {
    const buttonRepeat = document.querySelector('.buttonRepeat');
    buttonRepeat.disabled = 'true';
  }
  document.removeEventListener('click', preventEvent, true);
  document.removeEventListener('keydown', preventEvent, true);
};

;// ./src/js/startUserInput.js







const startUserInput = () => {
  findKeys().forEach((node) => {
    node.addEventListener('click', checkReceivedValue);
  });
  document.addEventListener('keydown', checkReceivedValue);
};

const endUserInput = () => {
  findKeys().forEach((node) => {
    node.removeEventListener('click', checkReceivedValue);
  });
  document.removeEventListener('keydown', checkReceivedValue);
};

const checkReceivedValue = (e) => {
  let currentValue;
  if (e.type === 'click') {
    currentValue = e.target.getAttribute('data_key');
  } else if (e.type === 'keydown') {
    currentValue = e.key.toUpperCase();
  }
  if (!currentValue) return;

  highlightSymbol(currentValue);

  setValueOnInput(currentValue);
  const userChars = findInput().value;
  const randomChars = variables.randomArrayByRound.join('');
  if (randomChars.startsWith(userChars)) {
    if (randomChars.length === userChars.length)
      variables.currentRound === 5
        ? showMessageVictory(true)
        : showMessageVictory();
  } else {
    showMessageError();
  }
};

const showMessageError = () => {
  const message = genElement('div', { class: 'errorMessage' }, [
    genElement('div', { class: 'main' }, ['Error!']),
  ]);
  const buttonRepeat = findRepeat();

  findRootMessage().innerHTML = '';
  findRootMessage().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  if (variables.toggleRepeat) {
    controls.prepend(buttonRepeat);
  } else {
    controls.prepend(buttonRepeat);
  }
  endUserInput();
};

const showMessageVictory = (levelSix = false) => {
  const nextButton = genElement('button', { class: 'nextButton' }, ['Next']);
  const message = genElement('div', { class: 'victoryMessage' }, [
    genElement('div', { class: 'main' }, [
      levelSix ? 'You won!!!' : 'You passed the round!',
    ]),
  ]);
  if (!levelSix) nextButton.addEventListener('click', moveNextRound);

  findRootMessage().innerHTML = '';
  findRootMessage().append(message);
  const controls = document.querySelector('.controls');
  controls.innerHTML = '';
  if (!levelSix) {
    controls.prepend(nextButton);
  } else {
    const repeat = findRepeat();
    repeat && controls.prepend(repeat);
  }
  endUserInput();
};

const moveNextRound = () => {
  findRootMessage().innerHTML = '';
  variables.toggleRepeat = true;
  variables.currentRound += 1;
  genLayout();
  toggleButtonStart();
  startGame();
};

const setValueOnInput = (value) => {
  const keyboardSymbols = keyboardByLevel[variables.valueLevel];
  if (keyboardSymbols.includes(value)) {
    const input = findInput();
    input.value = `${input.value}${value}`;
  }
};

const highlightSymbol = (currentValue) => {
  let charNode = document.querySelector(`[data_key="${currentValue}"]`);
  let promise = new Promise((resolve) => {
    findKeys().forEach((item) => item.classList.remove('activeKey'));
    charNode?.classList.add('activeKey');
    setTimeout(() => {
      charNode?.classList.remove('activeKey');
      resolve();
    }, 400);
  });
  return promise;
};

;// ./src/js/showSymbols.js



const showSymbols = (randomArray) => {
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
        }, 500);
      }, index * 500);
    });
  });
  console.log('randomArray:', randomArray);
  return promise;
};

;// ./src/js/repeatSequence.js




const repeatSequence = () => {
  findInput().value = '';
  findRootMessage().innerHTML = '';
  const buttonRepeat = document.querySelector('.buttonRepeat');
  if (variables.toggleRepeat) {
    startGame(true);
    variables.toggleRepeat = false;
    buttonRepeat.disabled = true;
  }
};

;// ./src/js/startGame.js










const startGame = (repeat = false) => {
  if (!repeat) {
    const buttonNewGame = genElement('button', { class: 'buttonNewGame' }, [
      'New Game',
    ]);
    const round = genElement(
      'div',
      { class: 'round', data_round: variables.currentRound },
      [`Round: ${variables.currentRound}/5`]
    );
    const input = genElement('input', { class: 'input', readonly: 'readonly' });
    const buttonRepeat = genElement(
      'button',
      { class: 'buttonRepeat', disabled: variables.toggleRepeat },
      ['Repeat the sequence']
    );
    findHeader().prepend(buttonNewGame);
    findGameParameters().append(round);
    findInputWrapper().prepend(input);
    findControls().append(buttonRepeat);
    buttonNewGame.addEventListener('click', startNewGame);
    buttonRepeat.addEventListener('click', repeatSequence);
  }

  const randomArray = repeat
    ? variables.randomArrayByRound
    : genRandomArrayByRound();

  blockUserInput();
  toggleButtonStart();
  showSymbols(randomArray).then(() => {
    unblockUserInput();
    startUserInput();
  });
  findSelect().setAttribute('disabled', 'disabled');
};

const genRandomArrayByRound = () => {
  const round = variables.currentRound;
  const sourceArray = keyboardByLevel[variables.valueLevel];
  const randomCharArray = sourceArray.slice().sort(() => Math.random() - 0.5);
  const randomCharArrayByRound = randomCharArray.slice(0, round * 2);
  variables.randomArrayByRound = randomCharArrayByRound;
  return randomCharArrayByRound;
};

const toggleButtonStart = () => {
  let buttonStart = document.querySelector('.buttonStart');
  if (buttonStart?.classList.contains('invisible')) {
    buttonStart.classList.remove('invisible');
  }
  buttonStart?.classList.add('invisible');
};

const startNewGame = () => {
  findRootMessage().innerHtml = '';
  variables.toggleRepeat = true;
  variables.currentRound = 1;
  variables.randomArrayByRound = [];
  genLayout();
};

;// ./src/js/Components/genLayout.js






const genLayout = () => {
  GAME_ROOT.innerHTML = '';
  const header = genElement('header', { class: 'header' }, [
    genElement('div', { class: 'gameParameters' }, [genLevel()]),
  ]);
  const buttonStart = genElement('button', { class: 'buttonStart' }, ['Start']);
  const main = genElement('main', { class: 'main' }, [
    genElement('div', { class: 'inputWrapper' }, [
      genElement('div', { class: 'wrapperMessage' }),
    ]),
    genElement('div', { class: 'keyboard', id: 'keyboard' }, genKeyboard()),
    genElement('div', { class: 'controls' }, [buttonStart]),
  ]);

  GAME_ROOT.append(header, main);
  buttonStart.addEventListener('click', () => startGame());
};

;// ./src/js/index.js



genLayout();

/******/ })()
;
//# sourceMappingURL=bundle.js.map