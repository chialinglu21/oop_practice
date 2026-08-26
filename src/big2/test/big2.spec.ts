import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import run from '../index';

const fixtureDir = join(process.cwd(), 'src/big2/test/fixture');

const cases = readdirSync(fixtureDir)
  .filter((file) => file.endsWith('.in'))
  .map((file) => file.replace(/\.in$/, ''))
  .sort();

describe('big2 golden tests', () => {
  it.each(cases)('%s', (name) => {
    const input = readFileSync(join(fixtureDir, `${name}.in`), 'utf8');
    const expected = readFileSync(join(fixtureDir, `${name}.out`), 'utf8');

    expect(run(input)).toBe(expected);
  });
});
