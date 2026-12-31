export type Topic = "tambah" | "kurang" | "kali" | "bagi" | "campur";
export type Level = "mudah" | "sedang" | "sulit";
export type Operator = "+" | "-" | "×" | ":";

export type Question = {
  id: number;
  a: number;
  b: number;
  operator: Operator;
  answer: number;
  options: number[];
};

export const QUESTIONS_PER_ROUND = 10;

export const TOPICS: { id: Topic; label: string; symbol: string; hint: string }[] = [
  { id: "tambah", label: "Penjumlahan", symbol: "+", hint: "Menambah bilangan" },
  { id: "kurang", label: "Pengurangan", symbol: "−", hint: "Mengurangi bilangan" },
  { id: "kali", label: "Perkalian", symbol: "×", hint: "Penjumlahan berulang" },
  { id: "bagi", label: "Pembagian", symbol: ":", hint: "Membagi sama banyak" },
  { id: "campur", label: "Campuran", symbol: "?", hint: "Semua operasi" },
];

export const LEVELS: { id: Level; label: string; hint: string }[] = [
  { id: "mudah", label: "Mudah", hint: "Bilangan sampai 20" },
  { id: "sedang", label: "Sedang", hint: "Bilangan sampai 100" },
  { id: "sulit", label: "Sulit", hint: "Bilangan sampai 999" },
];

const ADD_LIMIT: Record<Level, number> = { mudah: 20, sedang: 100, sulit: 999 };
const TIMES_RANGE: Record<Level, { factor: number; multiplier: number }> = {
  mudah: { factor: 5, multiplier: 5 },
  sedang: { factor: 5, multiplier: 10 },
  sulit: { factor: 10, multiplier: 10 },
};

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOperands(topic: Exclude<Topic, "campur">, level: Level) {
  if (topic === "tambah") {
    const limit = ADD_LIMIT[level];
    const a = randomInt(1, limit - 1);
    const b = randomInt(1, limit - a);
    return { a, b, operator: "+" as const, answer: a + b };
  }
  if (topic === "kurang") {
    const limit = ADD_LIMIT[level];
    const a = randomInt(2, limit);
    const b = randomInt(1, a - 1);
    return { a, b, operator: "-" as const, answer: a - b };
  }
  const { factor, multiplier } = TIMES_RANGE[level];
  const x = randomInt(1, factor);
  const y = randomInt(1, multiplier);
  if (topic === "kali") {
    return { a: x, b: y, operator: "×" as const, answer: x * y };
  }
  // Division is built from a multiplication fact so every answer is a whole number.
  const divisor = randomInt(1, factor);
  return { a: divisor * y, b: divisor, operator: ":" as const, answer: y };
}

function buildOptions(answer: number, a: number, b: number, operator: Operator) {
  const spread = Math.max(3, Math.round(answer * 0.15));
  const candidates = new Set<number>();
  const likelyMistakes =
    operator === "+" || operator === "-"
      ? [answer + 10, answer - 10, answer + 1, answer - 1]
      : [answer + a, answer - a, answer + b, answer - b];

  for (const mistake of shuffle(likelyMistakes)) {
    if (candidates.size >= 2) break;
    if (mistake >= 0 && mistake !== answer) candidates.add(mistake);
  }

  let attempts = 0;
  while (candidates.size < 3 && attempts < 100) {
    attempts++;
    const offset = randomInt(1, spread) * (Math.random() < 0.5 ? -1 : 1);
    const value = answer + offset;
    if (value >= 0 && value !== answer) candidates.add(value);
  }

  let fallback = answer + 1;
  while (candidates.size < 3) {
    if (fallback !== answer) candidates.add(fallback);
    fallback++;
  }

  return shuffle([answer, ...candidates]);
}

export function createRound(topic: Topic, level: Level): Question[] {
  const basicTopics = ["tambah", "kurang", "kali", "bagi"] as const;
  const seen = new Set<string>();
  const questions: Question[] = [];
  let attempts = 0;

  while (questions.length < QUESTIONS_PER_ROUND && attempts < 500) {
    attempts++;
    const pick = topic === "campur" ? basicTopics[randomInt(0, 3)] : topic;
    const { a, b, operator, answer } = buildOperands(pick, level);
    const key = `${a}${operator}${b}`;
    if (seen.has(key) && attempts < 400) continue;
    seen.add(key);
    questions.push({
      id: questions.length,
      a,
      b,
      operator,
      answer,
      options: buildOptions(answer, a, b, operator),
    });
  }

  return questions;
}

export function starsFor(score: number, total: number) {
  const ratio = total === 0 ? 0 : score / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.5) return 1;
  return 0;
}
