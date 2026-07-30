import { useState } from "react";
import { completeLesson } from "../../utils/progress";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type QuizProps = {
  lessonId: string;
  questions: QuizQuestion[];
  xp: number;
};

export default function Quiz({
  lessonId,
  questions,
  xp,
}: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const question = questions[currentQuestion];

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(answerIndex);

    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion === questions.length - 1) {
      completeLesson(lessonId, xp);
      setCompleted(true);
      return;
    }

    setSelectedAnswer(null);
    setCurrentQuestion(currentQuestion + 1);
  };

  if (completed) {
    return (
      <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
        <div className="text-5xl">🎉</div>

        <h2 className="mt-4 text-3xl font-bold">
          Lesson Complete!
        </h2>

        <p className="mt-3 text-slate-400">
          Great job! You completed the knowledge check.
        </p>

        <div className="mt-8 flex justify-center gap-8">
          <div>
            <p className="text-3xl font-bold text-cyan-400">
              {score}/{questions.length}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Score
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-cyan-400">
              +{xp}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              XP Earned
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm font-medium text-cyan-400">
        Knowledge Check
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Question {currentQuestion + 1} of {questions.length}
      </h2>

      <p className="mt-6 text-lg text-slate-200">
        {question.question}
      </p>

      <div className="mt-6 grid gap-3">
        {question.options.map((option, index) => (
          <button
            key={option}
            onClick={() => handleAnswer(index)}
            disabled={selectedAnswer !== null}
            className="rounded-xl border border-slate-700 p-4 text-left transition hover:border-cyan-400 hover:bg-slate-800 disabled:cursor-not-allowed"
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer !== null && (
        <div className="mt-6 rounded-xl border border-slate-700 p-4">
          {selectedAnswer === question.correctAnswer ? (
            <p className="font-medium text-green-400">
              ✓ Correct!
            </p>
          ) : (
            <p className="font-medium text-red-400">
              ✗ Not quite.
            </p>
          )}

          <p className="mt-2 text-sm text-slate-400">
            {question.explanation}
          </p>

          <button
            onClick={handleNext}
            className="mt-5 rounded-lg bg-cyan-500 px-5 py-2 font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            {currentQuestion === questions.length - 1
              ? "Finish Lesson"
              : "Next Question"}
          </button>
        </div>
      )}

      <div className="mt-6 text-sm text-slate-400">
        Score: {score}
      </div>
    </section>
  );
}