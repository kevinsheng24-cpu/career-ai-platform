import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import DashboardCard from "../components/DashboardCard";
import { getCurrentUser, logout } from "../lib/auth";

type User = {
  name?: string;
  university?: string;
  major?: string;
  careerInterest?: string;
};

type Resume = unknown;
type Profile = unknown;
type Roadmap = unknown;

type Recommendation = unknown;

const RESUME_KEY = "career-ai-resume";
const PROFILE_KEY = "career-ai-profile";
const ROADMAP_KEY = "career-ai-roadmap";
const INTERNSHIPS_KEY = "career-ai-internships";
const ALUMNI_KEY = "career-ai-alumni";

const modules = [
  {
    title: "Resume Analysis",
    status: "Completed ✓",
    description:
      "Upload your resume so Career AI can extract strengths, skills, and opportunities.",
    buttonLabel: "Upload Resume",
    href: "/resume-upload",
  },
  {
    title: "Career Profile",
    status: "Completed ✓",
    description:
      "Generate a personalized profile based on your education, major, and career goals.",
    buttonLabel: "Generate Profile",
    href: "/career-profile",
  },
  {
    title: "Career Roadmap",
    status: "Completed ✓",
    description:
      "Create a clear plan for the next steps in your academic and professional journey.",
    buttonLabel: "Create Roadmap",
    href: "/career-roadmap",
  },
  {
    title: "Internship Matching",
    status: "Completed ✓",
    description:
      "Discover internships that match your background, skills, and interests.",
    buttonLabel: "Find Internships",
    href: "/internships",
  },
];

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [resume, setResume] = useState<Resume>(null);
  const [profile, setProfile] = useState<Profile>(null);
  const [roadmap, setRoadmap] = useState<Roadmap>(null);
  const [internships, setInternships] = useState<Recommendation[]>([]);
  const [alumni, setAlumni] = useState<Recommendation[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser() as User | null;

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    setUser(currentUser);
    setResume(readJson(RESUME_KEY));
    setProfile(readJson(PROFILE_KEY));
    setRoadmap(readJson(ROADMAP_KEY));
    setInternships(readJson(INTERNSHIPS_KEY) || []);
    setAlumni(readJson(ALUMNI_KEY) || []);
    setReady(true);
  }, [router]);

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  const completedCount = useMemo(
    () => [resume, profile, roadmap, internships.length > 0, alumni.length > 0].filter(Boolean).length,
    [resume, profile, roadmap, internships, alumni],
  );
  const completionPercent = Math.round((completedCount / 5) * 100);

  const recentActivity = [
    resume ? "Resume uploaded" : null,
    profile ? "Career Profile generated" : null,
    roadmap ? "Career Roadmap created" : null,
    internships.length > 0 ? "Internship matches created" : null,
    alumni.length > 0 ? "Alumni matches generated" : null,
  ].filter(Boolean);

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading dashboard...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
                  Career Growth Center
                </p>
                <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Welcome back, {user?.name}
                </h1>
              </div>

              <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">University</span>
                  <span className="mt-1 block text-white">{user?.university}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Major</span>
                  <span className="mt-1 block text-white">{user?.major}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Career Interest</span>
                  <span className="mt-1 block text-white">{user?.careerInterest}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Logout
            </button>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
                  Profile Completion
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Career Progress</h2>
              </div>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                {completionPercent}% Completed
              </span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${completionPercent}%` }} />
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Resume, profile, roadmap, internships, and networking all contribute to your career growth center.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
              Recent Activity
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Latest actions</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {recentActivity.map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  - {item}
                </li>
              ))}
              {recentActivity.length === 0 ? (
                <li className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  - No recent activity yet
                </li>
              ) : null}
            </ul>
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
                Modules
              </p>
              <h2 className="mt-2 text-2xl font-semibold">Your next actions</h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {modules.map((module) => (
              <DashboardCard
                key={module.title}
                title={module.title}
                status={module.status}
                description={module.description}
                buttonLabel={module.buttonLabel}
                onClick={() => router.push(module.href)}
              />
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Quick Actions
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Jump back into your workflow</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => router.push("/resume-upload")} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
              Upload Resume
            </button>
            <button onClick={() => router.push("/career-profile")} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Generate Profile
            </button>
            <button onClick={() => router.push("/internships")} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Find Internships
            </button>
            <button onClick={() => router.push("/alumni")} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Connect Alumni
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
