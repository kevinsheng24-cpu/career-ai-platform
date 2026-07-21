import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import RoadmapTimeline from "../components/RoadmapTimeline";
import { getCurrentUser } from "../lib/auth";

const PROFILE_KEY = "career-ai-profile";
const ROADMAP_KEY = "career-ai-roadmap";

type Profile = {
  recommended_careers?: Array<{ title: string }>;
  careerInterest?: string;
};

type Roadmap = {
  career_goal: string;
  timeline: Array<{
    year: string;
    focus: string;
    skills: string[];
    actions: string[];
    milestones: string[];
  }>;
};

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function buildRoadmap(profile: Profile | null, user: any): Roadmap {
  const baseGoal = profile?.recommended_careers?.[0]?.title || user?.careerInterest || "career growth";

  return {
    career_goal: `Recommended career direction: ${baseGoal}`,
    timeline: [
      {
        year: "Freshman Year",
        focus: "Build foundation",
        skills: ["Excel", "Python", "Financial Modeling"],
        actions: ["Join finance clubs", "Network with alumni", "Complete finance projects"],
        milestones: ["Complete first internship"],
      },
      {
        year: "Sophomore Year",
        focus: "Gain experience",
        skills: ["Communication", "Analytical Thinking", "Interviewing"],
        actions: ["Apply for internships", "Build portfolio", "Attend career events"],
        milestones: ["Secure relevant internship"],
      },
      {
        year: "Junior Year",
        focus: "Recruiting preparation",
        skills: ["Case Interviewing", "Resume Writing", "Networking"],
        actions: ["Practice interviews", "Target employers", "Refine LinkedIn profile"],
        milestones: ["Create full recruiting plan"],
      },
      {
        year: "Senior Year",
        focus: "Full-time preparation",
        skills: ["Negotiation", "Professional Communication", "Leadership"],
        actions: ["Apply to full-time roles", "Finalize job search", "Prepare for transition"],
        milestones: ["Accept full-time offer"],
      },
    ],
  };
}

export default function CareerRoadmapPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    const savedProfile = readJson<Profile>(PROFILE_KEY);
    const savedRoadmap = readJson<Roadmap>(ROADMAP_KEY);

    setUser(currentUser);
    setProfile(savedProfile);
    setRoadmap(savedRoadmap);
    setReady(true);
  }, [router]);

  const hasProfile = useMemo(() => Boolean(profile), [profile]);

  function handleGenerate() {
    setLoading(true);
    setStatus("Loading... Building your career roadmap...");

    setTimeout(() => {
      const generatedRoadmap = buildRoadmap(profile, user);
      writeJson(ROADMAP_KEY, generatedRoadmap);
      setRoadmap(generatedRoadmap);
      setLoading(false);
      setStatus("Career roadmap generated successfully");
    }, 2200);
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading career roadmap...
        </div>
      </main>
    );
  }

  if (!hasProfile) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Career Roadmap
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Please generate your Career Profile first</h1>
          <button
            type="button"
            onClick={() => router.push("/career-profile")}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Go to Career Profile
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Career Roadmap
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Build your university career roadmap
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Generated from your saved Career Profile.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Generating..." : "Create Career Roadmap"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Back to Dashboard
            </button>
          </div>

          {status ? <p className="mt-4 text-sm text-cyan-200">{status}</p> : null}
        </header>

        {roadmap ? (
          <div className="grid gap-6">
            <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
                Career Goal
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Recommended career direction</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{roadmap.career_goal}</p>
            </section>

            <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
                Four-Year Roadmap
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Timeline</h2>
              <div className="mt-6">
                <RoadmapTimeline timeline={roadmap.timeline} />
              </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
                  Skill Development
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Skills to improve</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {roadmap.timeline.flatMap((item) => item.skills).map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-slate-950/30 px-4 py-2 text-sm text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
                  Action Checklist
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Next steps</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {roadmap.timeline.flatMap((item) => item.actions).map((action) => (
                    <li key={action} className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                      {action}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
