import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import GameRound from "./game-round";
import Player from "./player";

export default class Human extends Player {
  #rl = readline.createInterface({ input, output });

  constructor(order: number, name: string) {
    super(order, name);
  }

  async decideName(existNames: string[]): Promise<string> {
    let name = "";
    while (name.length === 0) {
      const answer = await this.#rl.question("你想叫什麼名字？");
      const isExist = existNames.includes(answer.trim());
      if (answer.trim().length > 0 && !isExist) {
        name = answer;
        break;
      }

      console.log(
        isExist ? "名字已被使用，請重新取名～" : "輸入無效，請重新輸入。\n",
      );
    }
    return name;
  }

  async decideExchange(round: number, players: Player[]): Promise<void> {
    // 1. 決定要不要換牌
    if (!this.isExchanged) {
      // 還未換過牌
      const othersPlayers = players.filter((f) => f !== this);
      const othersPlayersString = othersPlayers.map(
        (m, i) => `(${i + 1}) ${m.name}`,
      );

      let selected = 0;
      const answer = await this.#rl.question(
        `你是否要換牌: (0) 不換牌 ${othersPlayersString}`,
      );
      selected = parseInt(answer, 10);
      if (
        !isNaN(selected) &&
        selected >= 1 &&
        selected <= othersPlayers.length
      ) {
        // 要換牌
        const selectedPlayer = othersPlayers[selected + 1];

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
    // 2. 決定要出的牌
    const handCardList = this.cards
      .map((card, i) => `(${i + 1}) ${card.rank.name} of ${card.suit.name}`)
      .join("\n");
    console.log(`\n[Round ${round}] 你手上有的牌：\n ${handCardList}`);

    let selected: number;
    while (true) {
      const answer = await this.#rl.question(
        `請輸入你要出的牌 (0) Pass  or (1 ~ ${handCardList.length})`,
      );
      selected = parseInt(answer, 10);
      if (
        !isNaN(selected) &&
        selected >= 0 &&
        selected <= handCardList.length
      ) {
        break;
      }

      console.log("輸入無效，請重新輸入。\n");
    }

    console.log(
      selected === 0 ? `${this.name} Pass!` : `${this.name} 蓋牌完成！`,
    );
    return new GameRound(
      round,
      this,
      selected === 0 ? null : this.cards[selected - 1],
    );
  }

  closeGame() {
    this.#rl.close();
  }
}
