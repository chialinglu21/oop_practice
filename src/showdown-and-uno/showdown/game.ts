import { AbstractGame } from "../AbstractGame";
import PlayerType from "../AbstractPlayer";
import Card from "./card";
import Deck from "./deck";
import GamePoints from "./game-points";
import Player from "./player";

type RoundDecision = {
  player: PlayerType<Card>;
  card: Card;
};

export default class Game extends AbstractGame<Card> {
  #roundDecision: RoundDecision[] = [];
  #gamePoint: GamePoints;

  constructor(players: Player[]) {
    super(players, new Deck(), 13);

    console.log("Showdown Game\n");
    console.log("===================================================\n\n\n");

    this.#gamePoint = new GamePoints(this.players);
  }

  play() {
    console.log("=====================開始Showdown====================\n");
    let round = 1;
    while (round <= this.handSzie) {
      for (const player of this.players) {
        // - P1~P4 輪流 (Takes a turn) 出 (Show) 一張牌（此步驟彼此皆無法知曉彼此出的牌）。
        const card = player.decide() as Card;
        this.#roundDecision.push({ player, card });
      }
      // - 顯示 P1~P4 各出的牌的內容
      this.showCard();

      // - 將 P1~P4 出的牌進行比大小決勝負，將最勝者的分數(Point)加一。
      const roundWinner = this.compareCards();
      this.#gamePoint.addPoint(roundWinner);

      this.#roundDecision = [];
      round += 1;
    }

    console.log("=====================Showdown結束====================\n\n\n");
  }

  announceWinner(): void {
    if (this.players.length === 0) {
      throw Error("No players in the game!!");
    }

    const players = this.players.map((m) => ({ player: m, points: this.#gamePoint.getPlayerPoints(m) }));
    const winner = players.reduce((best, curr) => (curr.points > best.points ? curr : best));

    console.log(`恭喜 ${winner.player.name} 以 ${winner.points} 獲得勝利！！！！！ `);
  }

  private showCard() {
    for (let rd of this.#roundDecision) {
      console.log(`${rd.player.name} 出 ${rd.card.suit} ${rd.card.rank}`);
    }
  }
  private compareCards() {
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
}
