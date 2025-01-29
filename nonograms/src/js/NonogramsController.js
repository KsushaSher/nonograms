import { NonogramsModel } from './NonogramsModel';
import { NonogramsViews } from './NonogramsViews';
import audioClick from '../assets/audio/knopka-klik.mp3';
import audioWin from '../assets/audio/zvuk-pobedyi.mp3';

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
    this.view.render();
  }
  resetGame = () => {
    this.model.gameFinished = false;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true);
    this.view.wrapperNewButtons.innerHTML = '';
    this.view.message.innerHTML = '';
  };

  saveGame = () => {
    if (this.model.gameStarted) {
      const infoAboutGame = {
        level: this.model.level,
        template: this.model.template,
        userMatrix: this.model.userMatrix,
        gameStarted: this.model.gameStarted,
        sec: this.view.sec,
        min: this.view.min,
      };
      localStorage.setItem('savedGame', JSON.stringify(infoAboutGame));
      const getSavedItem = localStorage.getItem('savedGame');
      console.log('getItem', JSON.parse(getSavedItem));
    }
  };

  changeLevel = (event) => {
    this.model.level = event.target.value;
    this.model.template = this.model.getFirstTemplateByLevel();
    this.resetGame();
    this.view.renderOptionsSelectTemplate();
  };

  changeTemplate = (event) => {
    this.model.template =
      this.model.getTemplatesByLevel()[event.target.value].value;
    this.resetGame();
  };

  clickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      if (!this.model.gameStarted) {
        this.view.genStopWatch();
        this.view.renderNewButtons();
        this.model.gameStarted = true;
      }
      if (this.model.gameFinished) {
        return;
      }

      this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      const currentCell = this.model.userMatrix[row][col];
      this.model.userMatrix[row][col] = currentCell === 1 ? 0 : 1;
      this.view.doActiveCell([row, col]);
      const isValid = this.model.checkUserInput();
      if (isValid) {
        this.model.gameFinished = true;
        this.playAudioWin();
        this.view.showMessage(
          `Great! You have solved the nonogram in ${this.view.time} seconds!`
        );
        this.view.stopStopWatch();
      }
      console.log('userMatrix', this.model.userMatrix);
      // console.log('cell', userMatrix[row][col]);
    }
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      this.model.userMatrix[row][col] = 0;
      this.view.closeCell([row, col]);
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
}
