import type { Question } from "@/lib/math-game";
import { cn } from "@/lib/utils";

function Dots({ count, tone }: { count: number; tone: "primary" | "accent" | "faded" }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn(
            "size-5 rounded-full border-2 border-foreground/20",
            tone === "primary" && "bg-primary",
            tone === "accent" && "bg-accent",
            tone === "faded" && "bg-transparent",
          )}
        />
      ))}
    </>
  );
}

export function CounterVisual({ question }: { question: Question }) {
  const { a, b, operator, answer } = question;

  if (operator === "+" && answer <= 20) {
    return (
      <div aria-hidden="true" className="flex max-w-md flex-wrap justify-center gap-2">
        <Dots count={a} tone="primary" />
        <span className="w-2" />
        <Dots count={b} tone="accent" />
      </div>
    );
  }

  if (operator === "-" && a <= 20) {
    return (
      <div aria-hidden="true" className="flex max-w-md flex-wrap justify-center gap-2">
        <Dots count={a - b} tone="primary" />
        <Dots count={b} tone="faded" />
      </div>
    );
  }

  if (operator === "×" && answer <= 30) {
    return (
      <div aria-hidden="true" className="flex flex-wrap justify-center gap-3">
        {Array.from({ length: a }, (_, i) => (
          <div key={i} className="flex flex-wrap justify-center gap-1 rounded-xl bg-muted p-2">
            <Dots count={b} tone={i % 2 === 0 ? "primary" : "accent"} />
          </div>
        ))}
      </div>
    );
  }

  return null;
}
