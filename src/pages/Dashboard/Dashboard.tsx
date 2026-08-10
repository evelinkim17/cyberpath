import Navbar from "../../components/layout/Navbar";
import { getCompletedLessons, getXP } from "../../utils/progress";
import { roadmap } from "../../data/roadmap";
import LessonCard from "../../components/ui/LessonCard";

export default function Dashboard() {
  const completedLessons = getCompletedLessons();
  const xp = getXP();

  const totalLessons = roadmap.length;
  const completedCount = completedLessons.length;

  const progress =
    totalLessons === 0
      ? 0
      : Math.round((completedCount / totalLessons) * 100);

  const nextLesson = roadmap.find(
    (lesson) => !completedLessons.includes(lesson.id)
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-blue-500">
            Your learning journey
          </p>

          <h1 className="mt-3 text-5xl font-bold">
            Dashboard
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Keep learning. Keep building. Keep growing.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Total XP</p>

            <p className="mt-2 text-4xl font-bold text-cyan-400">
              {xp}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Lessons Completed
            </p>

            <p className="mt-2 text-4xl font-bold">
              {completedCount}
              <span className="text-xl text-slate-500">
                {" "}
                / {totalLessons}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Progress
            </p>

            <p className="mt-2 text-4xl font-bold">
              {progress}%
            </p>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                Your Progress
              </h2>

              <p className="mt-2 text-slate-400">
                {completedCount} of {totalLessons} lessons completed
              </p>
            </div>

            <span className="text-sm font-medium text-cyan-400">
              {progress}%
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {nextLesson && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold">
              Continue Learning
            </h2>

            <p className="mt-2 text-slate-400">
              Pick up where you left off.
            </p>

            <div className="mt-6">
              <LessonCard
                id={nextLesson.id}
                title={nextLesson.title}
                duration={nextLesson.duration}
                difficulty={nextLesson.difficulty}
                completed={false}
              />
            </div>
          </div>
        )}

        {completedCount === totalLessons && totalLessons > 0 && (
          <div className="mt-12 rounded-2xl border border-cyan-900 bg-slate-900 p-8 text-center">
            <div className="text-5xl">🎉</div>

            <h2 className="mt-4 text-2xl font-bold">
              Roadmap Complete!
            </h2>

            <p className="mt-2 text-slate-400">
              You've completed every lesson in Cyber Foundations.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}