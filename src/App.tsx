import { useEffect, useRef, useState } from "react";
import { Question } from "./Question";
import { questions } from "./questions";
import { clearScores, loadScores, saveScore } from "./scores";

type Screen = "home" | "quiz" | "result" | "scores";

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [scores, setScores] = useState(loadScores);
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new heading, so screen readers announce each screen.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.querySelector<HTMLElement>("h1")?.focus();
  }, [screen, questionIndex]);

  function startQuiz() {
    setQuestionIndex(0);
    setScore(0);
    setScreen("quiz");
  }

  function goToNext() {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex(questionIndex + 1);
      return;
    }
    setScores(
      saveScore({
        score,
        total: questions.length,
        finishedAt: new Date().toISOString(),
      }),
    );
    setScreen("result");
  }

  return (
    <div className="page">
      <header>
        <span className="brand">Trail Quiz</span>
        <nav aria-label="Main">
          <button className="link" onClick={() => setScreen("home")}>
            Home
          </button>
          <button className="link" onClick={() => setScreen("scores")}>
            Past scores
          </button>
        </nav>
      </header>

      <main ref={mainRef}>
        {screen === "home" && (
          <>
            <h1 tabIndex={-1}>Are you ready for the trail?</h1>
            <p>Answer five quick questions about staying safe on a hike.</p>
            <button onClick={startQuiz}>Start quiz</button>
          </>
        )}

        {screen === "quiz" && (
          <Question
            key={questionIndex}
            question={questions[questionIndex]}
            number={questionIndex + 1}
            total={questions.length}
            score={score}
            onCorrect={() => setScore(score + 1)}
            onNext={goToNext}
          />
        )}

        {screen === "result" && (
          <>
            <h1 tabIndex={-1}>
              You scored {score} out of {questions.length}
            </h1>
            <p>
              {score === questions.length
                ? "Perfect score. You're ready for the trail."
                : "Good effort. Try again to get them all."}
            </p>
            <div className="actions">
              <button onClick={startQuiz}>Play again</button>
              <button className="secondary" onClick={() => setScreen("scores")}>
                View past scores
              </button>
            </div>
          </>
        )}

        {screen === "scores" && (
          <>
            <h1 tabIndex={-1}>Past scores</h1>
            {scores.length === 0 ? (
              <p>No scores yet. Finish a quiz to see it here.</p>
            ) : (
              <>
                <ol className="scores" aria-label="Past scores">
                  {scores.map((entry, index) => (
                    <li key={`${entry.finishedAt}-${index}`}>
                      <strong>
                        {entry.score} out of {entry.total}
                      </strong>
                      <time dateTime={entry.finishedAt}>
                        {new Date(entry.finishedAt).toLocaleString()}
                      </time>
                    </li>
                  ))}
                </ol>
                <button className="secondary" onClick={() => setScores(clearScores())}>
                  Clear past scores
                </button>
              </>
            )}
          </>
        )}
      </main>

      <footer>
        Build {__BUILD_COMMIT__} · {__BUILD_BRANCH__}
      </footer>
    </div>
  );
}
