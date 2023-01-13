import { LEVELS } from "@/js/gameConstants.js";

const elementsDOM = {
  actionButtons: {},
  buttonWrapper: null,
  keyboardWrapper: null,
  keyboards: {
    [LEVELS[0]]: {},
    [LEVELS[1]]: {},
    [LEVELS[2]]: {},
  },
  levelButtons: {
    [LEVELS[0]]: {},
    [LEVELS[1]]: {},
    [LEVELS[2]]: {},
  },
  levelList: null,
  modal: {},
  outputField: null,
  roundCounter: null,
};

export default elementsDOM;
