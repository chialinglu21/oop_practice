import Card from "../card";

export type CardPattern = "單張" | "對子" | "順子" | "葫蘆";

export default abstract class CardPatternType {
  #cardType!: CardPattern;
  #cards: Card[] = [];
  #next: CardPatternType | null = null;

  constructor(next: CardPatternType | null) {
    this.#next = next;
  }

  protected set cardType(type) {
    this.#cardType = type;
  }
  get cardType() {
    return this.#cardType;
  }

  get cards(){
    if(this.#cards.length==0){
      throw new Error("[CardPatternType] No cards recoard");
    }

    return this.#cards;
  }

  protected get next() {
    return this.#next;
  }
  
  identify(cards: Card[]): CardPatternType|null {
    if(this.matchType(cards)){
      this.#cards=[...cards];
      return this;
    }else{
      return this.next === null? null : this.next.identify(cards); 
    }
  }
  
  abstract matchType(cards: Card[]): boolean;
  abstract beat(hand: CardPatternType): boolean;
}
