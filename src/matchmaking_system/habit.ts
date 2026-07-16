export default class Habit {
  #id: number;
  #name: string = "";

  constructor(id: number, name: string) {
    this.#id = id;
    this.#name = name;
  }

  set id(id: number) {
    if (!id) {
      throw Error("Invalid Habit ID number");
    }

    this.#id = id;
  }
  get id() {
    return this.#id;
  }

  set name(name: string) {
    if (name.length === 0) throw Error("Invalid Habit Name");
    this.#name = name;
  }
  get name() {
    return this.#name;
  }

  static fromJSON(data: { id: number; name: string }) {
    return new this(data.id, data.name);
  }
}
