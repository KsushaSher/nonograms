import { NonogramsModel } from './NonogramsModel';
import { NonogramsViews } from './NonogramsViews';
import audioClick from '../assets/audio/knopka-klik.mp3';
import audioWin from '../assets/audio/zvuk-pobedyi.mp3';
import {
  LS_KEY_SAVED_GAME,
  LS_KEY_SCORE_TABLE,
  LS_KEY_THEME,
} from './constants';

export class NonogramsController {
  constructor() {
    this.model = new NonogramsModel();
    this.view = new NonogramsViews(this.model);
  }

  init() {
    this.view.selectLevel.addEventListener('change', this.changeLevel);
    this.view.selectTemplate.addEventListener('change', this.changeTemplate);
    this.view.wrapperField.addEventListener('click', this.clickCell);
    this.view.wrapperField.addEventListener('contextmenu', this.rightClickCell);
    this.view.buttonReset.addEventListener('click', this.resetGame);
    this.view.buttonSaveGame.addEventListener('click', this.saveGame);
    this.view.buttonContinue.addEventListener('click', this.continueGame);
    this.view.buttonRandom.addEventListener('click', this.selectRandomGame);
    this.view.buttonTheme.addEventListener('click', this.changeTheme);
    this.view.buttonSolution.addEventListener('click', this.showSolution);
    this.view.buttonScoreTable.addEventListener('click', this.showScoreTable);
    this.view.buttonVolume.addEventListener('click', this.offVolume);
    this.view.render();
    this.view.addThemeForBody();
  }
  offVolume = () => {
    this.model.volume
      ? (this.model.volume = false)
      : (this.model.volume = true);

    this.view.changeVolume();
  };

  showScoreTable = () => {
    this.view.renderScoreTableModal();
  };

  showSolution = () => {
    this.model.gameFinished = true;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.template.value;
    this.view.renderGameField();
    this.view.stopStopWatch(true); //
    this.view.doActiveSaveGameAndReset();
    // this.view.time = '00:00';
  };

  changeTheme = () => {
    const hasAttribute = document.documentElement.hasAttribute('data-theme');
    if (hasAttribute) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(LS_KEY_THEME, '');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(LS_KEY_THEME, 'darkTheme');
    }
    this.model.themeLS = localStorage.getItem(LS_KEY_THEME);
  };

  resetGame = () => {
    this.model.gameFinished = false;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true); //
    this.view.time = '00:00';
    this.view.doActiveSaveGameAndReset();
  };

  saveGame = () => {
    if (this.model.gameStarted) {
      const infoAboutGame = {
        level: this.model.level,
        template: this.model.template,
        userMatrix: this.model.userMatrix,
        // gameStarted: this.model.gameStarted, // убрать
        sec: this.view.sec,
        min: this.view.min,
        time: this.view.time,
      };
      localStorage.setItem(LS_KEY_SAVED_GAME, JSON.stringify(infoAboutGame));
      this.model.savedGameLS = JSON.parse(
        localStorage.getItem(LS_KEY_SAVED_GAME)
      );
      this.view.renderContinueButton();
    }
  };

  continueGame = () => {
    this.model.gameStarted = false;
    this.view.stopStopWatch(true);
    const getSavedItem = this.model.savedGameLS;
    this.model.level = +getSavedItem.level;
    this.model.template = getSavedItem.template;
    this.model.userMatrix = JSON.parse(JSON.stringify(getSavedItem.userMatrix));
    this.view.sec = getSavedItem.sec;
    this.view.min = getSavedItem.min;
    this.view.time = getSavedItem.time;

    this.model.gameFinished = false;

    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
    this.view.renderGameField();

    this.view.doActiveSaveGameAndReset(true);
  };

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.resetGame();
    this.view.renderOptionsSelectTemplate();
  };

  changeTemplate = (event) => {
    const templates = this.model.getTemplatesByLevel();
    const template = templates.find((item) => item.name === event.target.value);
    this.model.template = template;
    this.resetGame();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      if (this.model.gameFinished) {
        return;
      }
      if (!this.model.gameStarted) {
        this.view.renderStopWatch();
        this.model.gameStarted = true;
      }
      this.model.volume && this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      const currentCell = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = currentCell === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.win();
      }
      this.view.doActiveSaveGameAndReset();
    }
  };

  win = () => {
    this.model.gameStarted = false;
    this.model.gameFinished = true;
    this.model.volume && this.playAudioWin();
    this.view.renderMessageModal();
    this.view.stopStopWatch();
    this.view.doActiveSaveGameAndReset(); //
    const infoAboutWinGame = {
      title: this.model.template.name,
      level: this.model.level,
      time: this.view.time,
    };
    this.model.tableLS.unshift(infoAboutWinGame);
    this.model.tableLS.length > 5 && this.model.tableLS.pop();
    localStorage.setItem(
      LS_KEY_SCORE_TABLE,
      JSON.stringify(this.model.tableLS)
    );
    this.model.time = '00:00';
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      this.model.volume && this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      this.model.userMatrix[row][col] = 'x';
      this.view.closeCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.win();
      }
    }
  };

  playAudioClick() {
    const createdAudioClick = new Audio(audioClick);
    createdAudioClick.play();
  }
  playAudioWin() {
    const createdAudioWin = new Audio(audioWin);
    createdAudioWin.play();
  }
  selectRandomGame = () => {
    this.model.level = this.model.genRandomLevel();
    this.model.template = this.model.genRandomTemplate();
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.time = '00:00';
    this.view.sec = 0;
    this.view.min = 0;

    this.view.stopStopWatch(true);
    this.model.gameStarted = false;
    this.model.gameFinished = false;

    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
    this.view.renderGameField();
  };
}
