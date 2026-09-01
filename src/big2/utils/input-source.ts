import { readSync } from "node:fs";

export interface InputSource {
  nextLine(): string;
}

export class ArrayInputSource implements InputSource {
  // Input from txt

  #lines: string[];
  #position = 0;

  constructor(lines: string[]) {
    this.#lines = lines;
  }

  nextLine(): string {
    if (this.#position >= this.#lines.length) {
      throw new Error("[ArrayInputSource] No more input lines");
    }
    return this.#lines[this.#position++];
  }
}

export class StdinInputSource implements InputSource {
  #buffer = "";
  #eof = false;

  nextLine(): string {
    while (true) {
      const newlineIndex = this.#buffer.indexOf("\n");

      if (newlineIndex !== -1) {
        // 還不是最後一個換行符號
        const line = this.#buffer.slice(0, newlineIndex).replace(/\r$/, "");
        this.#buffer = this.#buffer.slice(newlineIndex + 1);
        return line;
      }

      if (this.#eof) {
        if (this.#buffer.length > 0) {
          const line = this.#buffer;
          this.#buffer = "";
          return line;
        }
        throw new Error("[StdinInputSource] No more input lines");
      }

      const chunk = Buffer.alloc(1024);
      try {
        const bytesRead = readSync(0, chunk, 0, chunk.length, null);
        if (bytesRead === 0) {
          this.#eof = true;
        } else {
          this.#buffer += chunk.toString("utf8", 0, bytesRead);
        }
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === "EAGAIN") {
          continue; // 真人互動時 stdin 還沒資料，重試
        }
        throw err;
      }
    }
  }
}
