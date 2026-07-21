import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import InternshipCard from "../components/InternshipCard";
import { getCurrentUser } from "../lib/auth";
import { internships } from "../data/internships";
import { matchInternships } from "../lib/matching";

const PROFILE_KEY = "career-ai-profile";
const ROADMAP_KEY = "career-ai-roadmap";
const INTERNSHIPS_KEY = "career-ai-internships";

type Recommendation = {
  company: string;
  position: string;
  industry?: string;
  location?: string;
  duration?: string;
  reason?: string;
  match_score?: number;
  missing_skills?: string[];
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

export default function InternshipsPage() {
  const router = useRouter();
  const [user, setUser] = useState<unknown>(null);
  const [profile, setProfile] = useState<unknown>(null);
  const [roadmap, setRoadmap] = useState<unknown>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    const savedProfile = readJson(PROFILE_KEY);
    const savedRoadmap = readJson(ROADMAP_KEY);

    setUser(currentUser);
    setProfile(savedProfile);
    setRoadmap(savedRoadmap);
    setReady(true);
  }, [router]);

  const hasProfile = useMemo(() => Boolean(profile), [profile]);
  const hasRoadmap = useMemo(() => Boolean(roadmap), [roadmap]);

  function handleGenerate() {
    const matched = matchInternships({ profile, roadmap, internships }).slice(0, 6) as Recommendation[];
    writeJson(INTERNSHIPS_KEY, matched);
    setRecommendations(matched);
    setStatus("Recommended internships generated successfully");
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading internships...
        </div>
      </main>
    );
  }

  if (!hasProfile) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Internship Matching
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

  if (!hasRoadmap) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Internship Matching
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Please create your Career Roadmap first</h1>
          <button
            type="button"
            onClick={() => router.push("/career-roadmap")}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Go to Career Roadmap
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
            Internship Matching
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Recommended Internships For You
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Based on your Career Profile and Roadmap.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Generate Internship Matches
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

        {recommendations.length > 0 ? (
          <section className="grid gap-5">
            {recommendations.map((internship) => (
              <InternshipCard key={`${internship.company}-${internship.position}`} internship={internship} />
            ))}
          </section>
        ) : (
          <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-300 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
            Click <span className="text-white">Generate Internship Matches</span> to create personalized recommendations.
          </section>
        )}
      </div>
    </main>
  );
}
