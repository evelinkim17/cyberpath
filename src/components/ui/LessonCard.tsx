import { Link } from "react-router-dom";

type LessonCardProps = {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  completed: boolean;
};

export default function LessonCard({
  id,
  title,
  duration,
  difficulty,
  completed,
}: LessonCardProps) {
  return (
    <Link
      to={`/lesson/${id}`}
      className="block rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-400 hover:bg-slate-800"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">
          {title}
        </h2>

        <span className="text-2xl">
          {completed ? "✅" : "⚪"}
        </span>
      </div>

      <div className="mt-4 flex gap-4 text-sm text-slate-400">
        <span>⏱ {duration}</span>
        <span>⭐ {difficulty}</span>
      </div>
    </Link>
  );
}