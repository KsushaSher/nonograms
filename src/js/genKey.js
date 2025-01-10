import { genElement } from './genElement';

export const genKey = (char) => {
  const key = genElement('div', { class: 'key' }, [char]);
  return key;
};
