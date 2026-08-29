import Card from "../card";
import CardPatternType from "../card-patterns/card-pattern-type";
import { cardCompare } from "../utils/card-util";
import Player from "./player";

export default class AiPlayer extends Player {
  setName(): void {
    this.name = `AI${this.index}`;
  }

  decide(topPlay: CardPatternType | null): Card[] | "PASS" {
    if (!topPlay) {
      return [this.lowestCard(this.cards)];
    }

    if (topPlay.cardType !== "單張") {
      return "PASS";
    }

    const beatingCards = this.cards.filter((card) => cardCompare(card, topPlay.cards[0]) === card);
    if (beatingCards.length === 0) {
      return "PASS";
    }

    return [this.lowestCard(beatingCards)];
  }

  private lowestCard(cards: Card[]): Card {
    return cards.reduce((min, card) => (cardCompare(min, card) === min ? card : min));
  }
}
