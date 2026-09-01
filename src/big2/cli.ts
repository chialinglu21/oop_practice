import FullHousePattern from "./card-patterns/full-house-pattern";
import PairPattern from "./card-patterns/pair-pattern";
import SinglePattern from "./card-patterns/single-pattern";
import StraightPattern from "./card-patterns/straight-pattern";
import Deck from "./deck";
import Game from "./game";
import HumanPlayer from "./players/human-player";
import Player from "./players/player";
import { StdinInputSource } from "./utils/input-source";
import { ConsoleOutputSink } from "./utils/output-sink";

export default function playCli(): void {
  const deck = new Deck();
  deck.shuffle();

  const lineSource = new StdinInputSource();
  const output = new ConsoleOutputSink();
  const cardPatternChain = new SinglePattern(new PairPattern(new StraightPattern(new FullHousePattern(null))));

  const players: Player[] = [];
  for (let index = 0; index < 4; index++) {
    players.push(new HumanPlayer(index, cardPatternChain, lineSource, output));
  }

  new Game(players, output, deck).start();
}
