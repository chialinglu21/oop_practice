import GameRound from "./game-round";
import Player from "./player";

export default class AI extends Player {
  constructor(order: number, name: string) {
    super(order, name);
  }

  async decision(round: number): Promise<GameRound> {
    const random = this.cards[Math.floor(Math.random() * this.cards.length)];

    console.log(`${this.name} 蓋牌完成！`);
    return new GameRound(round, this, random);
  }
}
