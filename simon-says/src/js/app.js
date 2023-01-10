import createDOMTree from "./createDOMTree.js";
import keyboard from "./keyboard.js";
import { newGame } from "./newGame.js";

export default function app() {
  createDOMTree();
  newGame();
  keyboard();
}
