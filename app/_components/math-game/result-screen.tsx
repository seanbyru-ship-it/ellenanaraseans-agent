import { Star } from "lucide-react";
import { starsFor } from "@/lib/math-game";
import { cn } from "@/lib/utils";
import type { AnswerRecord } from "./question-stage";

type ResultScreenProps = {
  records: AnswerRecord[];
  onReplay: () => void;
  onMenu: () => void;
};

const MESSAGES = [
  "Jangan menyerah, ayo coba lagi!",
  "Lumayan! Terus berlatih, ya.",
  "Bagus sekali! Sedikit lagi sempurna.",
  "Luar biasa! Kamu juara berhitung!",
];

export function ResultScreen({ records, onReplay, onMenu }: ResultScreenProps) {
  const score = records.filter((record) => record.correct).length;
  const total = records.length;
  const stars = starsFor(score, total);
  const mistakes = records.filter((record) => !record.correct);

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6 pt-4 text-center">
      <h1 className="font-heading text-4xl font-bold md:text-5xl">Permainan Selesai!</h1>

      <div className="flex gap-2" role="img" aria-label={`${stars} dari 3 bintang`}>
        {[0, 1, 2].map((i) => (
          <Star
            key={i}
            aria-hidden="true"
            className={cn("size-14", i < stars ? "fill-accent text-accent" : "fill-secondary text-border")}
          />
        ))}
      </div>

      <p className="font-heading text-3xl font-bold">
        Nilaimu: <span className="text-primary">{score}</span> dari {total}
      </p>
      <p className="text-lg leading-relaxed text-muted-foreground">{MESSAGES[stars]}</p>

      {mistakes.length > 0 && (
        <section className="flex w-full flex-col gap-3 rounded-3xl border-4 border-border bg-card p-5 text-left text-card-foreground">
          <h2 className="font-heading text-xl font-bold">Ayo pelajari lagi</h2>
          <ul className="flex flex-col gap-2">
            {mistakes.map(({ question, chosen }) => (
              <li key={question.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-secondary px-4 py-2">
                <span className="font-heading text-lg font-bold tabular-nums">
                  {question.a} {question.operator === "-" ? "−" : question.operator} {question.b} ={" "}
                  {question.answer}
                </span>
                <span className="text-sm text-muted-foreground">Jawabanmu: {chosen}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={onReplay}
          className="rounded-full bg-accent px-10 py-3 font-heading text-xl font-bold text-accent-foreground shadow-[0_6px_0_var(--accent-shadow)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:translate-y-1 active:shadow-none"
        >
          Main Lagi
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="rounded-full border-4 border-border bg-card px-10 py-3 font-heading text-xl font-bold text-card-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        >
          Ganti Materi
        </button>
      </div>
    </div>
  );
}
