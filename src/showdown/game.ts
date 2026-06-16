import Player from "./player";

class Game {
  #p1: Player;
  #p2: Player;
  #p3: Player;
  #p4: Player;
  #currentRun: number = 0;

  constructor(p1: Player, p2: Player, p3: Player, p4: Player) {
    this.#p1 = p1;
    this.#p2 = p2;
    this.#p3 = p3;
    this.#p4 = p4;
  }

  private showWinner() {}
  private showRoundCard(round: number, deck: Deck) {}
  public start() {}
}
