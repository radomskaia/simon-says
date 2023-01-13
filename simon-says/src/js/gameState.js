import { LEVELS } from "@/js/gameConstants.js";

const gameState = {
  roundCounter: 0,
  level: LEVELS[0],
  isPlaying: false,
  isMistake: false,
  isPressed: false,
  isClicked: false,
  sequenceArray: [],
  sequenceButtons: [],
  sequence: "",
};

export default gameState;
