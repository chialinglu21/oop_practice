export interface LineSource {
  nextLine(): string;
}

export class ArrayLineSource implements LineSource {
  #lines: string[];
  #position = 0;

  constructor(lines: string[]) {
    this.#lines = lines;
  }

  nextLine(): string {
    if (this.#position >= this.#lines.length) {
      throw new Error("[ArrayLineSource] No more input lines");
    }
    return this.#lines[this.#position++];
  }
}
