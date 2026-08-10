import { useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import { lessons } from "../../data/lessons";
import InteractiveActivity from "../../components/lesson/InteractiveActivity";
import Quiz from "../../components/lesson/Quiz";

export default function Lesson() {
  const { lessonId } = useParams();

  const lesson = lessons.find(
    (lesson) => lesson.id === lessonId
  );

  if (!lesson) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <Navbar />

        <section className="mx-auto max-w-4xl px-6 py-16">
          <h1 className="text-4xl font-bold">
            Lesson not found
          </h1>

          <p className="mt-4 text-slate-400">
            We couldn't find the lesson you're looking for.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-4xl px-6 py-12">
        {/* Lesson Header */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-medium text-cyan-400">
            Cybersecurity Fundamentals
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            {lesson.title}
          </h1>

          <p className="text-lg text-slate-400">
            {lesson.description}
          </p>

          <div className="mt-5 flex gap-4 text-sm text-slate-400">
            <span>⏱ {lesson.duration}</span>
            <span>⭐ {lesson.xp} XP</span>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="space-y-8">
          {lesson.sections.map((section) => (
            <article key={section.heading}>
              <h2 className="mb-3 text-2xl font-semibold">
                {section.heading}
              </h2>

              <p className="leading-7 text-slate-300">
                {section.content}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Activity */}
        <InteractiveActivity lessonId={lesson.id} />

        {/*Quiz */}
        <Quiz
          lessonId={lesson.id}
          questions={lesson.quiz}
          xp={lesson.xp}
        />
      </section>
    </main>
  );
}