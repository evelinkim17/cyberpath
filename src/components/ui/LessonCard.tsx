type LessonCardProps = {
  title: string;
  duration: string;
  difficulty: string;
  completed: boolean;
};

export default function LessonCard({
  title,
  duration,
  difficulty,
  completed,
}: LessonCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>

        <span className="text-2xl">
          {completed ? "✅" : "⚪"}
        </span>
      </div>

      <div className="mt-4 flex gap-4 text-sm text-slate-400">
        <span>⏱ {duration}</span>
        <span>⭐ {difficulty}</span>
      </div>
    </div>
  );
}