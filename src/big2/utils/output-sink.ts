export interface OutputSink {
  write(line: string): void;
}

export class ConsoleOutputSink implements OutputSink {
  write(line: string): void {
    console.log(line);
  }
}

export class BufferedOutputSink implements OutputSink {
  #lines: string[] = [];

  write(line: string): void {
    this.#lines.push(line);
  }

  toString(): string {
    return this.#lines.join("\n") + "\n";
  }
}
