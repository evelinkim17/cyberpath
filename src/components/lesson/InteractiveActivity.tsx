import { useState } from "react";

type InteractiveActivityProps = {
  lessonId: string;
};

type Activity = {
  question: string;
  description: string;
  options: string[];
  correctAnswer: string;
  correctMessage: string;
  incorrectMessage: string;
};

const activities: Record<string, Activity> = {
  "what-is-cybersecurity": {
    question: "Which information should you protect?",
    description:
      "Select an item to see whether it should be protected.",
    options: [
      "Password",
      "Bank account details",
      "Holiday photo",
      "Game score",
    ],
    correctAnswer: "Password",
    correctMessage:
      "✓ Correct! Passwords are sensitive information and should be protected.",
    incorrectMessage:
      "✗ Not quite. Think about whether this information could be sensitive or useful to an attacker.",
  },

  "how-computers-work": {
    question: "Which component executes instructions?",
    description:
      "Choose the part of the computer responsible for executing instructions.",
    options: [
      "CPU",
      "Monitor",
      "Keyboard",
      "Printer",
    ],
    correctAnswer: "CPU",
    correctMessage:
      "✓ Correct! The CPU executes instructions and performs calculations.",
    incorrectMessage:
      "✗ Not quite. Think about which component performs the actual processing.",
  },

  "operating-systems": {
    question: "What does an operating system manage?",
    description:
      "Choose the best answer.",
    options: [
      "Computer resources",
      "Only websites",
      "Only passwords",
      "Only images",
    ],
    correctAnswer: "Computer resources",
    correctMessage:
      "✓ Correct! Operating systems manage resources such as CPU, memory, files, and processes.",
    incorrectMessage:
      "✗ Not quite. Think about what sits between applications and computer hardware.",
  },

  "linux-basics": {
    question: "Which command lists files in a directory?",
    description:
      "Choose the Linux command you would use to see the files in your current directory.",
    options: [
      "ls",
      "cd",
      "pwd",
      "mkdir",
    ],
    correctAnswer: "ls",
    correctMessage:
      "✓ Correct! The ls command lists files and directories.",
    incorrectMessage:
      "✗ Not quite. Think about the command used to list directory contents.",
  },

  networking: {
    question: "Which of these is an IP address?",
    description:
      "Choose the value that looks like an IPv4 address.",
    options: [
      "192.168.1.10",
      "cyberpath.com",
      "password123",
      "index.html",
    ],
    correctAnswer: "192.168.1.10",
    correctMessage:
      "✓ Correct! 192.168.1.10 is an example of an IPv4 address.",
    incorrectMessage:
      "✗ Not quite. An IPv4 address is normally written as four numbers separated by dots.",
  },

  "web-basics": {
    question: "Which protocol protects HTTP communication with encryption?",
    description:
      "Choose the protocol that provides encrypted communication between a browser and a web server.",
    options: [
      "FTP",
      "HTTP",
      "HTTPS",
      "DNS",
    ],
    correctAnswer: "HTTPS",
    correctMessage:
      "✓ Correct! HTTPS uses encryption to protect communication between the browser and server.",
    incorrectMessage:
      "✗ Not quite. Look for the secure version of HTTP.",
  },
};

export default function InteractiveActivity({
  lessonId,
}: InteractiveActivityProps) {
  const activity = activities[lessonId];

  const [selected, setSelected] = useState<string | null>(null);

  if (!activity) {
    return null;
  }

  const isCorrect = selected === activity.correctAnswer;

  return (
    <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm font-medium text-cyan-400">
        Interactive Activity
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        {activity.question}
      </h2>

      <p className="mt-2 text-slate-400">
        {activity.description}
      </p>

      <div className="mt-6 grid gap-3">
        {activity.options.map((option) => (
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
              {activity.correctMessage}
            </p>
          ) : (
            <p className="font-medium text-red-400">
              {activity.incorrectMessage}
            </p>
          )}
        </div>
      )}
    </section>
  );
}