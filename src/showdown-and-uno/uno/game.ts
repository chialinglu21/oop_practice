import { AbstractGame } from "../AbstractGame";
import PlayerType from "../AbstractPlayer";
import Card from "./card";
import Deck from "./deck";
import Player from "./player";

export default class Game extends AbstractGame<Card> {
  #targetCard: Card;
  #recycleDeck: Deck;
  #winner: PlayerType<Card>;

  constructor(players: Player[]) {
    super(players, new Deck(), 5);
    this.#recycleDeck = new Deck();
    console.log("Uno Game\n");
    console.log("===================================================\n\n\n");
  }

  play() {
    console.log("=====================開始 Uno====================\n");
    // - 從牌堆中翻出第一張牌到檯面上。
    this.#targetCard = this.deck.drawCard();
    console.log(`目前亮牌為 ${this.#targetCard.color} ${this.#targetCard.symbol} \n\n\n`);
    this.#recycleDeck.addCard(this.#targetCard);

    outer: while (true) {
      for (const player of this.players) {
        let decideCard = null;
        console.log(`請 P${player.id} ${player.name} 出牌：\n`);
        const triedCards = new Set<Card>();
        while (true) {
          // - 如果玩家手上每張牌都試過且都不合法，玩家就必須從牌堆中抽一張牌，
          if (triedCards.size >= player.remainingCardsAmount()) {
            player.addCard(this.drawCardSafely());
            console.log(`${player.name} 手上沒有可出的牌，從牌堆中抽取一張牌！\n`);
            break;
          }

          decideCard = player.decide();

          // - 如果玩家沒有任何可出的牌，玩家就必須從牌堆中抽一張牌，
          if (decideCard === null) {
            player.addCard(this.drawCardSafely());
            console.log(`${player.name} 手上沒有可出的牌，從牌堆中抽取一張牌！\n`);
            break;
          }

          // - 玩家出的牌必須與檯面上最新的牌的顏色一樣，或是數字一樣。出完的牌就會成為檯面上最新的牌。
          if (this.validateCard(decideCard)) {
            this.#targetCard = decideCard;
            this.#recycleDeck.addCard(this.#targetCard);
            console.log(`${player.name} 出牌 ,目前亮牌為 ${this.#targetCard.color} ${this.#targetCard.symbol} \n`);
            break;
          }

          triedCards.add(decideCard);
          player.addCard(decideCard);
        }

        // - 最快出完手中牌的人為遊戲的贏家。
        if (this.isGameOver(player)) {
          this.#winner = player;
          break outer;
        }
      }
    }

    console.log("===================== Uno 結束 ====================\n\n\n");
  }

  announceWinner(): void {
    if (!this.#winner) {
      throw Error("No winner for now");
    }
    console.log(`恭喜 ${this.#winner.name}  獲得勝利！！！！！ `);
  }

  private isGameOver(player: PlayerType<Card>) {
    return player.remainingCardsAmount() === 0;
  }

  private validateCard(card: Card) {
    if (card.color === this.#targetCard.color || card.symbol === this.#targetCard.symbol) {
      return true;
    }

    console.log(
      `${card.color} ${card.symbol} 不符合檯面上的牌 ${this.#targetCard.color} ${this.#targetCard.symbol}，請重新出牌！！ \n`,
    );
    return false;
  }

  private isDeckEmpty() {
    return this.deck.cards.length === 0;
  }

  private reArangeDeck() {
    this.deck.mergeCards(this.#recycleDeck.clearDeck(this.#targetCard));
    this.deck.shuffle();
  }

  private drawCardSafely(): Card {
    if (this.isDeckEmpty()) {
      console.log("牌堆沒牌了，重整牌面！ \n");
      this.reArangeDeck();
    }
    return this.deck.drawCard();
  }
}
