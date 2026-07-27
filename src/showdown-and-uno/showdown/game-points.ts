import PlayerType from "../AbstractPlayer";
import Card from "./card";
import Player from "./player";

interface PlayerPoints {
  playerId: number;
  points: number;
}

export default class GamePoints {
  #recoards: PlayerPoints[] = [];

  constructor(players: PlayerType<Card>[]) {
    this.#recoards = players.map((m) => ({ playerId: m.id, points: 0 }));
  }

  addPoint(player: PlayerType<Card>) {
    const playerIndex = this.#recoards.findIndex((f) => f.playerId === player.id);
    if (playerIndex === -1) {
      throw Error(`Player ${player.name} is not in the game`);
    }

    this.#recoards[playerIndex].points += 1;
  }

  getPlayerPoints(player: PlayerType<Card>) {
    const playerIndex = this.#recoards.findIndex((f) => f.playerId === player.id);
    if (playerIndex === -1) {
      throw Error(`Player ${player.name} is not in the game`);
    }

    return this.#recoards[playerIndex].points;
  }
}
