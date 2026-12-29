import kaplay from "kaplay";
import { GameManager } from "./controller/game-manager";
// import "kaplay/global"; // uncomment if you want to use without the k. prefix


export const k = kaplay();

const gameManager = GameManager.instance;

gameManager.start(k);


