import Game from "../showdown-and-uno/showdown/game";
import Player from "../showdown-and-uno/showdown/player";
import AiPlayer from "./showdown/ai-player";
import HumanPlayer from "./showdown/human-player";

export default function run() {
  console.log("Showdown Game");
  console.log("==================================================");

  const players: Player[] = [
    new AiPlayer(1, "P1"),
    new AiPlayer(2, "P2"),
    new AiPlayer(3, "P3"),
    new HumanPlayer(4, "P4"),
  ];
  const game = new Game(players);
  game.start();
}
