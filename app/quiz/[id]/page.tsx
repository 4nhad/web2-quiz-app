"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { quizzes, type Quiz } from "@/lib/quizzes";

export default function QuizPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const id = params?.id;
  const found = quizzes.find((qz) => qz.id === id);

  if (!found) {
    return (
      <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
        <h1>Quiz not found</h1>
      </main>
    );
  }

  const quiz: Quiz = found;

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const total = quiz.questions.length;
  const current = quiz.questions[index];

  if (!current) {
    return (
      <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
        <h1>Question not found</h1>
      </main>
    );
  }

  function checkAnswer() {
    if (selected === null || checked) return;
    if (selected === current.correctIndex) setScore((s) => s + 1);
    setChecked(true);
  }

  function nextQuestion() {
    if (!checked) return;

    const isLast = index >= total - 1;
    if (isLast) {
      router.push(`/results?quiz=${quiz.id}&score=${score}&total=${total}`);
      return;
    }

    setIndex((i) => i + 1);
    setSelected(null);
    setChecked(false);
  }

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 28, marginBottom: 6 }}>{quiz.title}</h1>

      <div style={{ opacity: 0.8, marginBottom: 16 }}>
        Question {index + 1} of {total} • Score: {score}
      </div>

      <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>{current.text}</h2>

        <div style={{ display: "grid", gap: 10 }}>
          {current.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = checked && i === current.correctIndex;
            const isWrongSelected =
              checked && isSelected && i !== current.correctIndex;

            return (
              <button
                key={`${quiz.id}-${index}-${i}`}
                onClick={() => !checked && setSelected(i)}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: 10,
                  border: "1px solid #ccc",
                  background: isCorrect
                    ? "#d1fae5"
                    : isWrongSelected
                    ? "#fee2e2"
                    : isSelected
                    ? "#e5e7eb"
                    : "white",
                  color: "#111",
                  cursor: checked ? "default" : "pointer",
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button
            onClick={checkAnswer}
            disabled={selected === null || checked}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #ccc",
              cursor: selected === null || checked ? "not-allowed" : "pointer",
            }}
          >
            Check Answer
          </button>

          <button
            onClick={nextQuestion}
            disabled={!checked}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #ccc",
              cursor: !checked ? "not-allowed" : "pointer",
            }}
          >
            {index >= total - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

