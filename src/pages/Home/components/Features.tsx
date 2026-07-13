import FeatureCard from "../../../components/ui/FeatureCard";

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold">
          Why Choose <span className="text-blue-500">CyberPath?</span>
        </h2>

        <p className="mt-4 text-slate-400">
          Everything you need to start your cybersecurity journey.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">

        <FeatureCard
          emoji="🧭"
          title="Guided Roadmaps"
          description="Follow a structured learning path from beginner to advanced."
        />

        <FeatureCard
          emoji="🧠"
          title="Interactive Lessons"
          description="Short lessons with examples that make complex topics easy."
        />

        <FeatureCard
          emoji="🎮"
          title="Gamified Progress"
          description="Earn XP, unlock badges, and stay motivated while learning."
        />

      </div>
    </section>
  );
}