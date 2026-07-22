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
    // 遊戲開始時，依序執行以下：
    // - 請 P1~P4 為自己取名 (Name himself)
    console.log("=====================玩家依序取名====================");
    for (const player of this.#players) {
      player.createName();
      console.log(`P${player.id} 取名為 ${player.name}`);
    }
    console.log("=====================玩家取名完畢====================");

    // - 牌堆會進行洗牌 (Shuffle)
    console.log("=====================進行洗牌====================");
    this.#deck.shuffle();
    console.log("=====================洗牌完畢====================");

    // 抽牌階段：
    // - 由 P1 開始
    // - P1~P4 輪流從牌堆中抽牌 (Draw Card)，直到所有人都擁有手牌 (Hand) 13 張牌為止。
    //
    // 抽完牌後，在接下來的 13 回合中，每一回合依序執行以下：
    // - P1~P4 輪流 (Takes a turn) 出 (Show) 一張牌（此步驟彼此皆無法知曉彼此出的牌）。
    // - 顯示 P1~P4 各出的牌的內容。
    // - 將 P1~P4 出的牌進行比大小決勝負，將最勝者的分數(Point)加一。
    // - 13 回合後，P1~P4 皆已出完全部的牌，遊戲結束。取得最多分數的玩家為勝者，將勝者的名稱顯示出來。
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

    return winner.player;
  }
  private showWinner(): Player {
    const maxPoints = Math.max(...this.#players.map((p) => p.points));
    const winners = this.#players.filter((p) => p.points === maxPoints);

    return winners[0];
  }
}
