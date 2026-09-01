import Deck from "../deck";

export interface Shuffler {
  shuffle(deck: Deck): void;
}

export class RandomShuffler implements Shuffler {
  shuffle(deck: Deck): void {
    deck.shuffle();
  }
}

export class IdentityShuffler implements Shuffler {
  shuffle(_deck: Deck): void {}
}
