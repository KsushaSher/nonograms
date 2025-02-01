import { genElement } from './utils/genElement';

export class Modal {
  constructor(rootModal) {
    this.root = document.getElementsByTagName('body')[0];
    this.rootModal = rootModal;
  }

  genModal(title, content) {
    const closeButton = genElement('button', { class: 'buttonCloseModal' }, [
      'OK',
    ]);
    closeButton.addEventListener('click', this.close);
    const modal = genElement('div', { class: 'wrapperModal' }, [
      genElement('div', { class: 'modal' }, [
        genElement('div', { class: 'modalTitle' }, [title]),
        content,
        closeButton,
      ]),
    ]);
    return modal;
  }

  open(title, content) {
    const modal = this.genModal(title, content);
    this.rootModal.append(modal);
    this.root.classList.toggle('.noScroll');
    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('wrapperModal')) {
        this.close();
      }
    });
  }

  close = () => {
    this.root.classList.toggle('.noScroll');
    this.rootModal.innerHTML = '';
  };
}
