import Link from "next/link";

const features = [
  {
    title: "AI Resume Analysis",
    description:
      "AI analyzes your resume and identifies your strengths, skills, and career opportunities.",
  },
  {
    title: "Career Roadmap",
    description:
      "Generate a personalized college career plan based on your goals.",
  },
  {
    title: "Internship Matching",
    description:
      "Find internship opportunities that match your background.",
  },
  {
    title: "Alumni Networking",
    description:
      "Discover relevant alumni and build meaningful connections.",
  },
];

export default function IndexPage() {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-28">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-5 py-14 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6 lg:px-12 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.16),transparent_28%)]" />
          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-200">
              Built for ambitious students and international talent
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Navigate Your Career Path With AI
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Analyze your experience, discover career opportunities, and connect with alumni who can help you succeed.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Upload Resume
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                See Features
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="mt-20">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
              Core capabilities
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              Everything you need to navigate career decisions
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
