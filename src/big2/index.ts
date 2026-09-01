import FullHousePattern from "./card-patterns/full-house-pattern";
import PairPattern from "./card-patterns/pair-pattern";
import SinglePattern from "./card-patterns/single-pattern";
import StraightPattern from "./card-patterns/straight-pattern";
import Deck from "./deck";
import Game from "./game";
import HumanPlayer from "./players/human-player";
import Player from "./players/player";
import { parseCards } from "./utils/card-util";
import { ArrayInputSource } from "./utils/input-source";
import { BufferedOutputSink } from "./utils/output-sink";
import { IdentityShuffler } from "./utils/shuffler";

export default function run(input: string): string {
  const lines = input.split(/\r?\n/);
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }

  const [deckLine, ...rest] = lines;
  const deck = new Deck(parseCards(deckLine));
  const inputSource = new ArrayInputSource(rest);
  const output = new BufferedOutputSink();

  const cardPatternChain = new SinglePattern(new PairPattern(new StraightPattern(new FullHousePattern(null))));

  const players: Player[] = [];
  for (let index = 0; index < 4; index++) {
    players.push(new HumanPlayer(index, cardPatternChain, inputSource, output));
  }

  new Game(players, output, deck, new IdentityShuffler()).start();
  return output.toString();
}
