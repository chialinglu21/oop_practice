export default class Card {
  #no: number;
  #rank: Rank;
  #suit: Suit;

  constructor(no: number, rank: Rank, suit: Suit) {
    this.#no = no;
    this.#rank = rank;
    this.#suit = suit;
  }

  static generatCards() {
    const deck: Card[] = [];
    const ranks = [
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "J",
      "Q",
      "K",
      "A",
    ];
    const suits = ["Clubs", "Diamonds", "Hearts", "Spades"];
    let no = 0;

    ranks.forEach((rankName: string, rankWeight: number) => {
      suits.forEach((suitName: string, suitWeight: number) => {
        no += 1;
        deck.push(
          new Card(
            no,
            { weight: rankWeight, name: rankName } as Rank,
            { weight: suitWeight, name: suitName } as Suit,
          ),
        );
      });
    });

    return deck;
  }

  protected set no(no: number) {
    if (no < 1 || no > 52) {
      throw new Error("Invalid card number");
    }
    this.#no = no;
  }
  get no() {
    return this.#no;
  }

  protected set rank(rank: Rank) {
    if (rank.weight < 0 || rank.weight > 13) {
      throw new Error("Invalid rank weight");
    }

    if (rank.name.trim() === "") {
      throw new Error("Invalid rank name");
    }

    this.#rank = rank;
  }
  get rank() {
    return this.#rank;
  }

  protected set suit(suit: Suit) {
    if (suit.weight < 0 || suit.weight > 3) {
      throw new Error("Invalid suit weight");
    }

    if (suit.name.trim() === "") {
      throw new Error("Invalid suit name");
    }

    this.#suit = suit;
  }
  get suit() {
    return this.#suit;
  }
}

interface Rank {
  weight: number;
  name: string;
}

interface Suit {
  weight: number;
  name: string;
}
