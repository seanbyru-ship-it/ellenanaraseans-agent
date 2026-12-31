"use client";

import { useState } from "react";
import { createRound, type Level, type Question, type Topic } from "@/lib/math-game";
import { GameMenu } from "./game-menu";
import { QuestionStage, type AnswerRecord } from "./question-stage";
import { ResultScreen } from "./result-screen";

type GameState =
  | { phase: "menu" }
  | { phase: "playing"; topic: Topic; level: Level; questions: Question[]; roundId: number }
  | { phase: "result"; topic: Topic; level: Level; records: AnswerRecord[] };

export function MathGame() {
  const [state, setState] = useState<GameState>({ phase: "menu" });
  const [topic, setTopic] = useState<Topic>("tambah");
  const [level, setLevel] = useState<Level>("mudah");

  const startRound = (nextTopic: Topic, nextLevel: Level) => {
    setState({
      phase: "playing",
      topic: nextTopic,
      level: nextLevel,
      questions: createRound(nextTopic, nextLevel),
      roundId: Date.now(),
    });
  };

  return (
    <div className="theme-game flex min-h-dvh flex-col bg-background font-sans text-foreground">
      <header className="flex items-center justify-between px-4 py-4 md:px-8">
        <button
          type="button"
          onClick={() => setState({ phase: "menu" })}
          className="flex flex-col items-start rounded-lg text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        >
          <span className="font-heading text-2xl font-bold leading-none text-primary md:text-3xl">
            Petualangan Hitung
          </span>
          <span className="text-sm font-semibold text-muted-foreground">Matematika Kelas 2 SD</span>
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 pb-10 md:px-8">
        {state.phase === "menu" && (
          <GameMenu
            topic={topic}
            level={level}
            onTopicChange={setTopic}
            onLevelChange={setLevel}
            onStart={() => startRound(topic, level)}
          />
        )}
        {state.phase === "playing" && (
          <QuestionStage
            key={state.roundId}
            questions={state.questions}
            onQuit={() => setState({ phase: "menu" })}
            onFinish={(records) =>
              setState({ phase: "result", topic: state.topic, level: state.level, records })
            }
          />
        )}
        {state.phase === "result" && (
          <ResultScreen
            records={state.records}
            onReplay={() => startRound(state.topic, state.level)}
            onMenu={() => setState({ phase: "menu" })}
          />
        )}
      </main>
    </div>
  );
}
