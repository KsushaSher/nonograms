import { generateCard } from "./card/generateCard.js";

export const renderCards = (data, random = false) => {
  if (Array.isArray(data) && data.length > 0) {
    renderCardsToDomOnHome(data);
    renderCardsToDom(data, random);
  }
};

const renderCardsToDomOnHome = (data) => {
  const homeCardsWrapper = getCardWrapperForHome();
  if (!homeCardsWrapper) return;
  const cards = data.map(generateCard);
  const randomCards = getRandomArrayCards(cards).slice(1, 5);
  randomCards.forEach((randomCard) => {
    homeCardsWrapper.append(randomCard);
  });
};

const renderCardsToDom = (data, random) => {
  const cardsWrapper = getCardWrapper();
  if (!cardsWrapper) return;
  const cards = data.map(generateCard);

  if (random) {
    const randomCards = getRandomArrayCards(cards);
    randomCards.forEach((randomCard) => {
      cardsWrapper.append(randomCard);
    });
  } else {
    cards.forEach((card) => {
      cardsWrapper.append(card);
    });
  }
};

const getCardWrapperForHome = () => {
  const homeCardContainer = document.querySelector(".cards");
  if (!homeCardContainer) {
    return null;
  }
  homeCardContainer.innerHTML = "";
  return homeCardContainer;
};
const getCardWrapper = () => {
  const cardContainer = document.querySelector(".gifts__cards");
  if (!cardContainer) {
    return null;
  }
  cardContainer.innerHTML = "";
  return cardContainer;
};

const getRandomArrayCards = (data) => {
  return [...data].sort(() => Math.random() - 0.5);
};
renderCards();
