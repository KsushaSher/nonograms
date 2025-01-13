export const GAME_ROOT = document.getElementsByTagName('body')[0];

export const LEVELS = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export const NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
export const LETTERS = [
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

export const keyboardByLevel = {
  [LEVELS.easy]: NUMBERS,
  [LEVELS.medium]: LETTERS,
  [LEVELS.hard]: NUMBERS.concat(LETTERS),
};
