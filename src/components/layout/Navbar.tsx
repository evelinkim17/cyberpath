import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <h1 className="text-2xl font-bold text-blue-500">
          CyberPath
        </h1>

        <div className="flex items-center gap-8">

          <Link
            to="/roadmap"
            className="text-slate-300 transition hover:text-blue-500"
          >
            Roadmaps
          </Link>

          <Link
            to="/lesson"
            className="text-slate-300 transition hover:text-blue-500"
          >
            Lessons
          </Link>

          <Link
            to="/dashboard"
            className="text-slate-300 transition hover:text-blue-500"
          >
            Dashboard
          </Link>

          <Link to="/roadmap" className="rounded-lg bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-500">
            Get Started
          </Link>

        </div>
      </div>
    </nav>
  );
}