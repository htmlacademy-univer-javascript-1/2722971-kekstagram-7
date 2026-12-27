const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]+$/u;
const TAGS_PATTERN = /\S+/gu;
const FIELD_CLASS = 'img-upload__field-wrapper';
const VALIDATION_OPTIONS = {
  classTo: FIELD_CLASS,
  errorTextParent: FIELD_CLASS,
  errorTextClass: 'img-upload__error',
  errorTextTag: 'div'
};
const HASHTAG_FORMAT_ERROR = `После # укажите от 1 до ${MAX_HASHTAG_LENGTH - 1} букв или цифр`;
const HASHTAG_COUNT_ERROR = `Допустимо не более ${MAX_HASHTAGS} хэш-тегов`;
const HASHTAG_DUPLICATE_ERROR = 'Хэш-теги не должны повторяться';
const COMMENT_ERROR = `Комментарий не должен превышать ${MAX_COMMENT_LENGTH} символов`;

const getHashtagError = (value) => {
  const tags = value.match(TAGS_PATTERN) || [];
  if (tags.length > MAX_HASHTAGS) {
    return HASHTAG_COUNT_ERROR;
  }

  const uniqueTags = new Set();
  for (const tag of tags) {
    if (tag.length > MAX_HASHTAG_LENGTH || !HASHTAG_PATTERN.test(tag)) {
      return HASHTAG_FORMAT_ERROR;
    }
    const normalizedTag = tag.toLowerCase();
    if (uniqueTags.has(normalizedTag)) {
      return HASHTAG_DUPLICATE_ERROR;
    }
    uniqueTags.add(normalizedTag);
  }
  return '';
};

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const createValidation = (formElement) => {
  const validator = new Pristine(formElement, {...VALIDATION_OPTIONS});
  const hashtagsElement = formElement.querySelector('.text__hashtags');
  const commentElement = formElement.querySelector('.text__description');
  const fieldElements = [hashtagsElement, commentElement];
  let hashtagError;

  const validateHashtags = (value) => {
    hashtagError = getHashtagError(value);
    return !hashtagError;
  };

  validator.addValidator(hashtagsElement, validateHashtags, () => hashtagError);
  validator.addValidator(commentElement, validateComment, COMMENT_ERROR);
  return {
    validate() {
      return validator.validate();
    },
    reset() {
      validator.reset();
      // Pristine удаляет сообщения, но оставляет ссылки на них в полях.
      fieldElements.forEach((fieldElement) => {
        fieldElement.removeAttribute('aria-invalid');
        fieldElement.removeAttribute('aria-describedby');
      });
    },
    hasFocus() {
      return fieldElements.includes(document.activeElement);
    }
  };
};

export {createValidation};
