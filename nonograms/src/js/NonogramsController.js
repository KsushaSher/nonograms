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
    this.view.buttonContinue.addEventListener('click', this.continueGame);
    this.view.buttonRandom.addEventListener('click', this.selectRandomGame);
    this.view.buttonTheme.addEventListener('click', this.changeTheme);
    this.view.buttonSolution.addEventListener('click', this.showSolution);
    this.view.render();
    this.view.addThemeForBody();
    this.view.renderButtonTheme();
    this.initScoreTable();
  }
  showSolution = () => {
    this.model.userMatrix = this.model.template.value;
    this.view.renderGameField();
  };

  changeTheme = () => {
    const root = this.view.root;
    root.classList.toggle('darkTheme');
    root.classList.contains('darkTheme')
      ? localStorage.setItem('theme', 'darkTheme')
      : localStorage.setItem('theme', '');

    this.view.renderButtonTheme();
  };

  resetGame = () => {
    this.model.gameFinished = false;
    this.model.gameStarted = false;
    this.model.userMatrix = this.model.resetUserMatrix();
    this.view.renderGameField();
    this.view.stopStopWatch(true);
    this.view.wrapperNewButtons.innerHTML = '';
    this.view.message.innerHTML = '';
    this.view.stopStopWatch(true);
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
        time: this.view.time,
      };
      localStorage.setItem('savedGame', JSON.stringify(infoAboutGame));
      const getSavedItem = localStorage.getItem('savedGame');
      console.log('getSavedItem:', JSON.parse(getSavedItem));
    }
  };

  continueGame = () => {
    this.view.stopStopWatch(true);
    const getSavedItem = JSON.parse(localStorage.getItem('savedGame'));

    this.model.level = +getSavedItem.level;
    this.model.template = getSavedItem.template;
    this.model.userMatrix = getSavedItem.userMatrix;
    this.model.gameStarted = getSavedItem.gameStarted;
    this.model.gameFinished = getSavedItem.gameFinished;
    this.view.sec = getSavedItem.sec;
    this.view.min = getSavedItem.min;
    this.view.time = getSavedItem.time;

    // this.view.renderNewButtons();
    this.view.renderGameField();
    this.view.genStopWatch();
    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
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
      if (!this.model.gameStarted) {
        this.view.genStopWatch();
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
        this.getWin();
      }
      // console.log('userMatrix', this.model.userMatrix);
    }
  };

  win = () => {
    this.model.gameFinished = true;
    this.playAudioWin();
    this.view.showMessage(
      `Great! You have solved the nonogram in ${this.view.time} seconds!`
    );
    this.view.stopStopWatch();

    const infoAboutWinGame = {
      title: this.model.template.name,
      level: this.model.level,
      time: this.view.time,
    };
    const dataTable = JSON.parse(localStorage.getItem('scoreTable'));
    const updatedDataTable = dataTable.unshift(infoAboutWinGame).pop();
    localStorage.setItem('scoreTable', JSON.stringify(updatedDataTable));

    //удалить
    const getUpdatedDataTable = JSON.parse(localStorage.getItem('scoreTable'));
    console.log('getUpdatedDataTable:', getUpdatedDataTable);
  };

  initScoreTable = () => {
    const scoreTable = Array(5);

    //удалить
    const scoreTableFromLS = JSON.parse(localStorage.getItem('scoreTable'));
    console.log('scoreTableFromLS:', scoreTableFromLS);
  };

  rightClickCell = (event) => {
    if (event.target.classList.contains('cell')) {
      event.preventDefault();
      this.playAudioClick();
      const [row, col] = event.target.getAttribute('data-key').split('-');
      this.model.userMatrix[row][col] = 'x';
      this.view.closeCell([row, col]);
    }
    console.log('userMatrix', this.model.userMatrix);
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
    // console.log('this.model.level:', this.model.level);
    // console.log('this.model.genRandomLevel():', this.model.genRandomLevel());

    this.model.level = this.model.genRandomLevel();
    this.model.template = this.model.genRandomTemplate();
    this.model.userMatrix = this.model.resetUserMatrix(0);

    this.view.renderOptionsSelectLevel();
    this.view.renderOptionsSelectTemplate();
    this.view.renderGameField();
  };
}
