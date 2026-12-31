"use client";

import { useState } from "react";
import type { Question } from "@/lib/math-game";
import { playCorrectSound, playWrongSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

export type AnswerRecord = { question: Question; chosen: number; correct: boolean };

type QuestionStageProps = {
  questions: Question[];
  onQuit: () => void;
  onFinish: (records: AnswerRecord[]) => void;
};

const PRAISE = ["Hebat!", "Pintar sekali!", "Betul!", "Keren!", "Mantap!"];

export function QuestionStage({ questions, onQuit, onFinish }: QuestionStageProps) {
  const [index, setIndex] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(true);

  const question = questions[index];
  const total = questions.length;
  const answered = chosen !== null;
  const isCorrect = answered && chosen === question.answer;
  const score = records.filter((record) => record.correct).length;
  const isLast = index === total - 1;

  const choose = (value: number) => {
    if (answered) return;
    if (soundOn) {
      if (value === question.answer) playCorrectSound();
      else playWrongSound();
    }
    setChosen(value);
    setRecords((prev) => [...prev, { question, chosen: value, correct: value === question.answer }]);
  };

  const next = () => {
    if (isLast) {
      onFinish(records);
      return;
    }
    setIndex((value) => value + 1);
    setChosen(null);
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6 pt-2">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onQuit}
          className="rounded-full border-2 border-border bg-card px-4 py-2 text-sm font-bold text-card-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        >
          Keluar
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSoundOn((value) => !value)}
            aria-pressed={soundOn}
            className="rounded-full border-2 border-border bg-card px-4 py-2 text-sm font-bold text-card-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
          >
            {soundOn ? "Suara: Nyala" : "Suara: Mati"}
          </button>
          <p className="font-heading text-lg font-bold">
            Skor: <span className="text-primary">{score}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-muted-foreground">
          Soal {index + 1} dari {total}
        </p>
        <div
          role="progressbar"
          aria-label="Kemajuan permainan"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + (answered ? 1 : 0)}
          className="h-4 w-full overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
      </div>

      <section
        aria-label="Soal"
        className="flex flex-col items-center gap-2 rounded-3xl border-4 border-border bg-card px-4 py-10 text-card-foreground"
      >
        <p className="text-base font-semibold text-muted-foreground">Berapa hasilnya?</p>
        <p className="font-heading text-6xl font-bold tabular-nums md:text-7xl">
          {question.a} {question.operator === "-" ? "−" : question.operator} {question.b} = ?
        </p>
      </section>

      <div className="grid grid-cols-2 gap-4">
        {question.options.map((option) => {
          const isAnswer = option === question.answer;
          const isPicked = option === chosen;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => choose(option)}
              className={cn(
                "rounded-2xl border-4 py-5 font-heading text-4xl font-bold tabular-nums transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring enabled:active:scale-95",
                !answered && "border-border bg-card text-card-foreground shadow-[0_6px_0_var(--border)]",
                answered && isAnswer && "border-success bg-success text-success-foreground",
                answered && isPicked && !isAnswer && "border-destructive bg-destructive text-destructive-foreground",
                answered && !isAnswer && !isPicked && "border-border bg-card text-muted-foreground opacity-60",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="flex min-h-24 flex-col items-center gap-3 text-center">
        {answered && (
          <>
            <p className={cn("font-heading text-2xl font-bold", isCorrect ? "text-success" : "text-destructive")}>
              {isCorrect
                ? PRAISE[index % PRAISE.length]
                : `Belum tepat. Jawaban yang benar adalah ${question.answer}.`}
            </p>
            <button
              type="button"
              onClick={next}
              autoFocus
              className="rounded-full bg-accent px-10 py-3 font-heading text-xl font-bold text-accent-foreground shadow-[0_6px_0_var(--accent-shadow)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:translate-y-1 active:shadow-none"
            >
              {isLast ? "Lihat Hasil" : "Soal Berikutnya"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
