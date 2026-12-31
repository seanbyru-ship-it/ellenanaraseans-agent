import { LEVELS, QUESTIONS_PER_ROUND, TOPICS, type Level, type Topic } from "@/lib/math-game";
import { cn } from "@/lib/utils";

type GameMenuProps = {
  topic: Topic;
  level: Level;
  onTopicChange: (topic: Topic) => void;
  onLevelChange: (level: Level) => void;
  onStart: () => void;
};

export function GameMenu({ topic, level, onTopicChange, onLevelChange, onStart }: GameMenuProps) {
  return (
    <div className="flex w-full max-w-3xl flex-col gap-8 pt-4">
      <section className="flex flex-col gap-2 text-center">
        <h1 className="font-heading text-4xl font-bold leading-tight text-balance md:text-5xl">
          Ayo belajar berhitung!
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
          Pilih materi dan tingkat kesulitan, lalu jawab {QUESTIONS_PER_ROUND} soal seru.
        </p>
      </section>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-heading text-xl font-bold">1. Pilih materi</legend>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {TOPICS.map((item) => {
            const selected = item.id === topic;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onTopicChange(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl border-4 bg-card px-3 py-4 text-card-foreground transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:scale-95",
                  selected ? "border-primary shadow-[0_6px_0_var(--primary)]" : "border-border shadow-[0_6px_0_var(--border)]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full font-heading text-3xl font-bold",
                    selected ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {item.symbol}
                </span>
                <span className="font-heading text-lg font-bold">{item.label}</span>
                <span className="text-sm text-muted-foreground">{item.hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-heading text-xl font-bold">2. Pilih tingkat kesulitan</legend>
        <div className="grid grid-cols-3 gap-3">
          {LEVELS.map((item) => {
            const selected = item.id === level;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onLevelChange(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl border-4 px-3 py-3 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:scale-95",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-card-foreground",
                )}
              >
                <span className="font-heading text-lg font-bold">{item.label}</span>
                <span className={cn("text-sm", selected ? "text-primary-foreground" : "text-muted-foreground")}>
                  {item.hint}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={onStart}
        className="self-center rounded-full bg-accent px-12 py-4 font-heading text-2xl font-bold text-accent-foreground shadow-[0_6px_0_var(--accent-shadow)] transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:translate-y-1 active:shadow-none"
      >
        Mulai Main
      </button>
    </div>
  );
}
