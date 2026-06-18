import AI from "./showdown/AI";
import Game from "./showdown/game";
import Human from "./showdown/Human";
import Player from "./showdown/player";

console.log("OOP Practice - TypeScript");
console.log("==================================================");

const players: Player[] = [
  new AI(1, "P1"),
  new AI(2, "P2"),
  new AI(3, "P3"),
  new Human(4, "P4"),
];
const game = new Game(players);
game.start();
