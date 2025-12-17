import Link from "next/link";
import { quizzes } from "@/lib/quizzes";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Quiz App</h1>
      <p style={{ marginBottom: 24 }}>Choose a quiz to start.</p>

      <div style={{ display: "grid", gap: 12 }}>
        {quizzes.map((q) => (
          <Link
            key={q.id}
            href={`/quiz/${q.id}`}
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 16,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <strong style={{ fontSize: 18 }}>{q.title}</strong>
            <div style={{ opacity: 0.8, marginTop: 6 }}>
              {q.questions.length} questions
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

