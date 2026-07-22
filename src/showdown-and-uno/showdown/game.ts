import Card from "./card";
import Deck from "./deck";
import Player from "./player";

type RoundDecision = {
  player: Player;
  card: Card;
};

export default class Game {
  #players: Player[];
  #deck: Deck;
  #roundDecision: RoundDecision[] = [];

  constructor(players: Player[]) {
    this.#players = [...players];
    this.#deck = new Deck();
  }

  start() {
    // - 請 P1~P4 為自己取名 (Name himself)
    console.log("=====================玩家依序取名====================");
    this.#players.sort();
    for (const player of this.#players) {
      player.createName();
      console.log(`P${player.id} 取名為 ${player.name}`);
    }
    console.log("=====================玩家取名完畢====================\n");

    // - 牌堆會進行洗牌 (Shuffle)
    console.log("=====================進行洗牌====================");
    this.#deck.shuffle();
    console.log("=====================洗牌完畢====================\n");

    // - P1~P4 輪流從牌堆中抽牌 (Draw Card)，直到所有人都擁有手牌 (Hand) 13 張牌為止。
    console.log("=====================玩家輪流從牌堆中抽牌====================");
    while (!this.meetDrawCardCriteria()) {
      for (const player of this.#players) {
        player.addCard(this.#deck.drawCard());
      }
    }
    console.log("=====================抽牌完畢====================\n");

    // 抽完牌後，在接下來的 13 回合中，每一回合依序執行以下：
    console.log("=====================開始Showdown====================");
    let round = 1;
    while (round < 14) {
      for (const player of this.#players) {
        // - P1~P4 輪流 (Takes a turn) 出 (Show) 一張牌（此步驟彼此皆無法知曉彼此出的牌）。
        const card = player.decide();
        this.#roundDecision.push({ player, card });
      }
      // - 顯示 P1~P4 各出的牌的內容
      this.showCard();

      // - 將 P1~P4 出的牌進行比大小決勝負，將最勝者的分數(Point)加一。
      const roundWinner = this.compareCards();
      roundWinner.addPoint();

      this.#roundDecision = [];
      round += 1;
    }

    console.log("=====================Showdown結束====================\n\n\n");

    // - 13 回合後，P1~P4 皆已出完全部的牌，遊戲結束。取得最多分數的玩家為勝者，將勝者的名稱顯示出來。
    const winner = this.showWinner();
    console.log(`恭喜 ${winner.name} 以 ${winner.points} 獲得勝利！！！！！ `);
  }

  private meetDrawCardCriteria() {
    for (const player of this.#players) {
      if (player.handCards.length < 13) {
        return false;
      }
    }
    return true;
  }
  private showCard() {
    for (let rd of this.#roundDecision) {
      console.log(`${rd.player.name} 出 ${rd.card.suit} ${rd.card.rank}`);
    }
  }
  private compareCards(): Player {
    if (this.#roundDecision.length === 0) {
      throw Error("No round decision!!");
    }

    const rankOrder = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    const suitOrder = ["CLUB", "DIAMOND", "HEART", "SPADE"];
    const winner = this.#roundDecision.reduce((best, curr) => {
      const bestRank = rankOrder.indexOf(best.card.rank);
      const currRank = rankOrder.indexOf(curr.card.rank);

      if (currRank > bestRank) return curr;
      if (currRank === bestRank && suitOrder.indexOf(curr.card.suit) > suitOrder.indexOf(best.card.suit)) {
        return curr;
      }
      return best;
    });

    console.log(`\n${winner.player.name} 以 ${winner.card.suit} ${winner.card.rank} 勝出!!\n\n`);
    return winner.player;
  }
  private showWinner(): Player {
    const maxPoints = Math.max(...this.#players.map((p) => p.points));
    const winners = this.#players.filter((p) => p.points === maxPoints);

    return winners[0];
  }
}
