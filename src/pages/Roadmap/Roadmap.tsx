import Navbar from "../../components/layout/Navbar";
import LessonCard from "../../components/ui/LessonCard";
import { roadmap } from "../../data/roadmap";
import { getCompletedLessons } from "../../utils/progress";

export default function Roadmap() {
  const completedLessons = getCompletedLessons();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-5xl font-bold">
          Cyber Foundations
        </h1>

        <p className="mt-3 text-slate-400">
          Your beginner-friendly cybersecurity learning path.
        </p>

        <div className="mt-12 space-y-6">
          {roadmap.map((lesson) => (
            <LessonCard
              key={lesson.id}
              id={lesson.id}
              title={lesson.title}
              duration={lesson.duration}
              difficulty={lesson.difficulty}
              completed={completedLessons.includes(lesson.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}