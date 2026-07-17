import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="flex min-h-[85vh] items-center justify-center px-6">
      <div className="mx-auto max-w-4xl text-center">

        <p className="text-blue-500 font-semibold tracking-wide uppercase">
          Learn • Practice • Grow
        </p>

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-7xl leading-tight">
          Learn Cybersecurity
          <br />
          Without Feeling
          <span className="text-blue-500"> Overwhelmed.</span>
        </h1>

        <p className="mt-6 text-lg text-slate-400">
          Guided roadmaps, bite-sized lessons, interactive quizzes,
          and hands-on activities designed for complete beginners.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/roadmap"
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
          >
            Start Learning →
          </Link>

          <Link
            to="/roadmap"
            className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-white transition duration-300 hover:border-blue-500 hover:bg-slate-900"
          >
            View Roadmap
          </Link>
        </div>

      </div>
    </section>
  );
}
