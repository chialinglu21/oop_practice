import AiPlayer from "./uno/ai-player";
import Game from "./uno/game";
import HumanPlayer from "./uno/human-player";
import Player from "./uno/player";

export default function run() {
  const players: Player[] = [
    new AiPlayer(1, "P1"),
    new AiPlayer(2, "P2"),
    new AiPlayer(3, "P3"),
    new HumanPlayer(4, "P4"),
  ];
  const game = new Game(players);
  game.start();
}
