import { useState, type FormEvent } from "react";
import type { Question as QuestionData } from "./questions";

type Props = {
  question: QuestionData;
  number: number;
  total: number;
  score: number;
  onCorrect: () => void;
  onNext: () => void;
};

export function Question({ question, number, total, score, onCorrect, onNext }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const isCorrect = selected === question.correctIndex;

  function checkAnswer(event: FormEvent) {
    event.preventDefault();
    if (selected === null || checked) return;
    setChecked(true);
    if (isCorrect) onCorrect();
  }

  return (
    <form onSubmit={checkAnswer}>
      <div className="status">
        <span>
          Question {number} of {total}
        </span>
        <span>Score: {score}</span>
      </div>
      <h1 id="prompt" tabIndex={-1}>
        {question.prompt}
      </h1>

      <fieldset aria-labelledby="prompt" disabled={checked}>
        {question.options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name="answer"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <div role="status">
        {checked && (
          <p className={isCorrect ? "feedback right" : "feedback wrong"}>
            {isCorrect ? "Correct! You earned 1 point." : `Not quite. ${question.hint}`}
          </p>
        )}
      </div>

      {checked ? (
        <button key="next" type="button" onClick={onNext}>
          {number === total ? "See result" : "Next question"}
        </button>
      ) : (
        <button key="check" type="submit" disabled={selected === null}>
          Check answer
        </button>
      )}
    </form>
  );
}
