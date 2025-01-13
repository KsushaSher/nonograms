import { genElement } from './genElement';

export const genKey = (char) => {
  const key = genElement('div', { class: 'key', data_key: char }, [char]);
  return key;
};
