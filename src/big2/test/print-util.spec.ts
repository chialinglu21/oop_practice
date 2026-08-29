import { describe, expect, it } from 'vitest';
import Card, { Rank, Suit } from '../card';
import {
  formatCard,
  formatCards,
  formatGameOver,
  formatHandTable,
  formatIllegalPass,
  formatInvalidPattern,
  formatPass,
  formatPlay,
  formatRoundStart,
  formatTurnAnnouncement,
} from '../utils/print-util';

function c(suit: Suit, rank: Rank): Card {
  return new Card(suit, rank);
}

describe('formatCard', () => {
  it.each([
    ['CLUB' as Suit, '3' as Rank, 'C[3]'],
    ['DIAMOND' as Suit, '6' as Rank, 'D[6]'],
    ['HEART' as Suit, 'Q' as Rank, 'H[Q]'],
    ['SPADE' as Suit, '2' as Rank, 'S[2]'],
    ['HEART' as Suit, '10' as Rank, 'H[10]'],
  ])('formats %s %s as %s', (suit, rank, expected) => {
    expect(formatCard(c(suit, rank))).toBe(expected);
  });
});

describe('formatCards', () => {
  it('joins multiple cards with single spaces, preserving order', () => {
    const cards = [c('DIAMOND', 'K'), c('HEART', 'K')];
    expect(formatCards(cards)).toBe('D[K] H[K]');
  });
});

describe('formatHandTable', () => {
  it('matches illegal-actions.out lines 3-4, padding the H[10] column to width 5', () => {
    const cards = [
      c('CLUB', '3'),
      c('DIAMOND', '6'),
      c('HEART', '6'),
      c('CLUB', '7'),
      c('HEART', '7'),
      c('SPADE', '8'),
      c('CLUB', '9'),
      c('DIAMOND', '9'),
      c('HEART', '10'),
      c('DIAMOND', 'J'),
      c('HEART', 'J'),
      c('SPADE', 'J'),
      c('HEART', 'Q'),
    ];

    expect(formatHandTable(cards)).toBe(
      '0    1    2    3    4    5    6    7    8     9    10   11   12\n' +
        'C[3] D[6] H[6] C[7] H[7] S[8] C[9] D[9] H[10] D[J] H[J] S[J] H[Q]'
    );
  });

  it('renders a single card with no extra padding', () => {
    const cards = [c('CLUB', '5')];
    expect(formatHandTable(cards)).toBe('0\nC[5]');
  });
});

describe('message formatters', () => {
  it('formatRoundStart', () => {
    expect(formatRoundStart()).toBe('新的回合開始了。');
  });

  it('formatTurnAnnouncement', () => {
    expect(formatTurnAnnouncement('水球')).toBe('輪到水球了');
  });

  it('formatPlay', () => {
    const cards = [c('CLUB', '4'), c('DIAMOND', '4')];
    expect(formatPlay('地瓜球', '對子', cards)).toBe('玩家 地瓜球 打出了 對子 C[4] D[4]');
  });

  it('formatPass', () => {
    expect(formatPass('水球')).toBe('玩家 水球 PASS.');
  });

  it('formatInvalidPattern', () => {
    expect(formatInvalidPattern()).toBe('此牌型不合法，請再嘗試一次。');
  });

  it('formatIllegalPass', () => {
    expect(formatIllegalPass()).toBe('你不能在新的回合中喊 PASS');
  });

  it('formatGameOver', () => {
    expect(formatGameOver('保齡球')).toBe('遊戲結束，遊戲的勝利者為 保齡球');
  });
});
