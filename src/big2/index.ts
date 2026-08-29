import FullHousePattern from "./card-patterns/full-house-pattern";
import PairPattern from "./card-patterns/pair-pattern";
import SinglePattern from "./card-patterns/single-pattern";
import StraightPattern from "./card-patterns/straight-pattern";
import Game from "./game";
import AiPlayer from "./players/ai-player";
import Player from "./players/player";

export default function run() {
  const cardPatternChain = new SinglePattern(new PairPattern(new StraightPattern(new FullHousePattern(null))));

  const players: Player[] = [];
  for (let index = 0; index < 4; index++) {
    players.push(new AiPlayer(index, cardPatternChain));
  }

  const game = new Game(players);
  game.start();
}
