export const showSymbols = (randomCharArrayByRound, nodeList) => {
  let promise = new Promise((resolve) => {
    randomCharArrayByRound.forEach((item, index) => {
      const node = Array.from(nodeList).find(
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
