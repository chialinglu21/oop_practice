import AI from "./ai";
import Game from "./game";
import Human from "./human";
import Player from "./player";

export default function run() {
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
}

