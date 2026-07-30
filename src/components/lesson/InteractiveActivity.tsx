import { useState } from "react";

export default function InteractiveActivity() {
  const [selected, setSelected] = useState<string | null>(null);

  const options = [
    "Password",
    "Bank account details",
    "Holiday photo",
    "Game score",
  ];

  const correctAnswers = [
    "Password",
    "Bank account details",
  ];

  const isCorrect = selected
    ? correctAnswers.includes(selected)
    : null;

  return (
    <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm font-medium text-cyan-400">
        Interactive Activity
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Which information should you protect?
      </h2>

      <p className="mt-2 text-slate-400">
        Select an item to see whether it should be protected.
      </p>

      <div className="mt-6 grid gap-3">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className="rounded-xl border border-slate-700 p-4 text-left transition hover:border-cyan-400 hover:bg-slate-800"
          >
            {option}
          </button>
        ))}
      </div>

      {selected && (
        <div className="mt-6 rounded-xl border border-slate-700 p-4">
          {isCorrect ? (
            <p className="font-medium text-green-400">
              ✓ Correct! This information should be protected.
            </p>
          ) : (
            <p className="font-medium text-red-400">
              ✗ Not quite. Think about whether this information
              could be sensitive or useful to an attacker.
            </p>
          )}
        </div>
      )}
    </section>
  );
}