"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ResultsInner() {
  const sp = useSearchParams();
  const quiz = sp.get("quiz") ?? "";
  const score = sp.get("score") ?? "0";
  const total = sp.get("total") ?? "0";

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 32, marginBottom: 10 }}>Results</h1>

      <p style={{ fontSize: 18, marginBottom: 20 }}>
        You scored <strong>{score}</strong> out of <strong>{total}</strong>.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <Link
          href={quiz ? `/quiz/${quiz}` : "/"}
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 12,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Retry Quiz
        </Link>

        <Link
          href="/"
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 12,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
          <h1>Loading results...</h1>
        </main>
      }
    >
      <ResultsInner />
    </Suspense>
  );
}
