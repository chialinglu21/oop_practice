import FullHousePattern from "./card-patterns/full-house-pattern";
import PairPattern from "./card-patterns/pair-pattern";
import SinglePattern from "./card-patterns/single-pattern";
import StraightPattern from "./card-patterns/straight-pattern";
import Deck from "./deck";
import Game from "./game";
import HumanPlayer from "./players/human-player";
import Player from "./players/player";
import { parseCards } from "./utils/card-util";
import { ArrayLineSource } from "./utils/line-source";

export default function run(input: string): string {
  const lines = input.split(/\r?\n/);
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }

  const [deckLine, ...rest] = lines;
  const deck = new Deck(parseCards(deckLine));
  const lineSource = new ArrayLineSource(rest);

  const cardPatternChain = new SinglePattern(new PairPattern(new StraightPattern(new FullHousePattern(null))));

  const players: Player[] = [];
  for (let index = 0; index < 4; index++) {
    players.push(new HumanPlayer(index, cardPatternChain, lineSource));
  }

  const game = new Game(players, deck);

  const logs: string[] = [];
  const originalLog = console.log;
  console.log = (message?: unknown): void => {
    logs.push(String(message));
  };

  try {
    game.start();
  } finally {
    console.log = originalLog;
  }

  return logs.join("\n") + "\n";
}
