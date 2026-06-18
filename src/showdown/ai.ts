import GameRound from "./game-round";
import Player from "./player";

export default class AI extends Player {
  constructor(order: number, name: string) {
    super(order, name);
  }

  async decideName(existNames: string[]): Promise<string> {
    const names = [
      "Alice",
      "Bob",
      "Charlie",
      "Diana",
      "Eve",
      "Frank",
      "Grace",
      "Hank",
    ];

    let choosedName: string;
    while (true) {
      choosedName = names[Math.floor(Math.random() * names.length)];

      if (!existNames.includes(choosedName)) break;
    }

    return choosedName;
  }

  async decideExchange(round: number, players: Player[]): Promise<void> {
    // 1. 決定要不要換牌
    if (!this.isExchanged) {
      // 還未換過牌
      const othersPlayers = players.filter((f) => f !== this);

      const random = Math.floor(Math.random() * othersPlayers.length + 1);
      if (random > 0 && random <= othersPlayers.length) {
        // 要換牌
        const selectedPlayer = othersPlayers[random - 1];

        this.exchangeRound = round;
        this.exchangePlayer = selectedPlayer;
        this.exchargeHands(selectedPlayer);
      }
    } else if (this.needExchangeBack(round)) {
      // 三回合到需要換回來
      this.exchargeHands(this.exchangePlayer);
    }
  }

  async decision(round: number): Promise<GameRound> {
    const selected = Math.floor(Math.random() * this.cards.length + 1);

    console.log(
      selected === 0 ? `${this.name} Pass!` : `${this.name} 蓋牌完成！`,
    );
    return new GameRound(
      round,
      this,
      selected === 0 ? null : this.cards[selected - 1],
    );
  }
}
