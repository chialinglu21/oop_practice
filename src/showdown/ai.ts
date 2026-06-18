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
    console.warn(
      "debug: in decideExchanged - ai ",
      this.name,
      this.isExchanged(),
      this.exchangeRound,
    );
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
        console.log(
          `${this.name} 指定要和 ${selectedPlayer.name} 交換手牌！\n`,
        );
      }
    } else if (this.needExchangeBack(round)) {
      // 三回合到需要換回來
      this.exchargeHands(this.exchangePlayer);
      console.log(
        `三回合後 ${this.name} 要和 ${this.exchangePlayer.name} 交換手牌回來！\n`,
      );
    }
  }

  async decision(round: number): Promise<GameRound> {
    const selected = Math.floor(Math.random() * this.cards.length + 1);

    if (selected === 0) {
      console.log("Pass!");
      return new GameRound(round, this, null);
    } else {
      const selectedCard = this.cards[selected - 1];
      this.cards = this.cards.filter((card) => card.no !== selectedCard.no);
      console.log(`${this.name} 蓋牌完成！`);
      return new GameRound(round, this, selectedCard);
    }
  }
}
