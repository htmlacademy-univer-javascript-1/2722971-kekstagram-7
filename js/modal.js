const ESCAPE_KEY = 'Escape';
const FOCUS_OPTIONS = {preventScroll: true};
const dialogs = [];

const getCurrentDialog = () => dialogs[dialogs.length - 1];

const onDocumentKeydown = (evt) => {
  if (evt.key === ESCAPE_KEY) {
    getCurrentDialog().onEscape(evt);
  }
};

const onDocumentFocusIn = (evt) => {
  const {dialogElement, focusElement} = getCurrentDialog();
  if (!dialogElement.contains(evt.target)) {
    focusElement.focus(FOCUS_OPTIONS);
  }
};

// При ошибке публикации форма остаётся под сообщением. Escape получает только верхнее окно.
const openModal = (dialogElement, focusElement, onEscape, lockScroll = true) => {
  if (!dialogs.length) {
    document.body.classList.toggle('modal-open', lockScroll);
    document.addEventListener('keydown', onDocumentKeydown);
    document.addEventListener('focusin', onDocumentFocusIn);
  }
  const controller = new AbortController();
  dialogs.push({dialogElement, focusElement, onEscape, controller, previousElement: document.activeElement});
  dialogElement.classList.remove('hidden');
  dialogElement.scrollTop = 0;
  focusElement.focus(FOCUS_OPTIONS);
  return controller.signal;
};

const closeModal = () => {
  const {dialogElement, controller, previousElement} = dialogs.pop();
  controller.abort();
  dialogElement.classList.add('hidden');
  if (!dialogs.length) {
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('focusin', onDocumentFocusIn);
    document.body.classList.remove('modal-open');
  }
  previousElement.focus(FOCUS_OPTIONS);
};

export {openModal, closeModal};
