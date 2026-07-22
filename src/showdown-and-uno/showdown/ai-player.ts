import Card from "./card";
import Player from "./player";

const AI_NAMES = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Hank"];
export default class AiPlayer extends Player {
  createName(): void {
    this.name = AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
  }
  decide(): Card {
    const index = Math.floor(Math.random() * this.handCards.length);
    const card = this.handCards[index];
    this.handCards = this.handCards.filter((_, i) => i !== index);
    return card;
  }
}
