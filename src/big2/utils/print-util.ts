import Card, { Suit } from "../card";
import { CardPattern } from "../card-patterns/card-pattern-type";

const SUIT_LABEL: Record<Suit, string> = {
  CLUB: "C",
  DIAMOND: "D",
  HEART: "H",
  SPADE: "S",
};

export function formatCard(card: Card): string {
  return `${SUIT_LABEL[card.suit]}[${card.rank}]`;
}

export function formatCards(cards: Card[]): string {
  return cards.map(formatCard).join(" ");
}

export function formatHandTable(cards: Card[]): string {
  const cardStrings = cards.map(formatCard);
  const widths = cardStrings.map((s, i) => Math.max(String(i).length, s.length));
  const header = widths.map((w, i) => String(i).padEnd(w)).join(" ").trimEnd();
  const row = widths.map((w, i) => cardStrings[i].padEnd(w)).join(" ").trimEnd();
  return `${header}\n${row}`;
}

export function formatRoundStart(): string {
  return "新的回合開始了。";
}

export function formatTurnAnnouncement(name: string): string {
  return `輪到${name}了`;
}

export function formatPlay(name: string, patternType: CardPattern, cards: Card[]): string {
  return `玩家 ${name} 打出了 ${patternType} ${formatCards(cards)}`;
}

export function formatPass(name: string): string {
  return `玩家 ${name} PASS.`;
}

export function formatInvalidPattern(): string {
  return "此牌型不合法，請再嘗試一次。";
}

export function formatIllegalPass(): string {
  return "你不能在新的回合中喊 PASS";
}

export function formatGameOver(winnerName: string): string {
  return `遊戲結束，遊戲的勝利者為 ${winnerName}`;
}

export function formatNamePrompt(): string {
  return "請輸入您的名字：";
}

export function formatInvalidName(): string {
  return "名字格式不正確，請重新輸入。";
}

export function formatPlayPrompt(): string {
  return "請輸入要出的牌的編號（以空白分隔），PASS 請輸入 -1：";
}
