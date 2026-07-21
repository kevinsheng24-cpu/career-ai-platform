import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import ProfileSection from "../components/ProfileSection";
import { getCurrentUser } from "../lib/auth";

const RESUME_KEY = "career-ai-resume";
const PROFILE_KEY = "career-ai-profile";

type ResumeMeta = {
  resumeId?: string;
  fileName?: string;
  originalFileName?: string;
  url?: string;
  uploadedAt?: string;
  status?: string;
};

type Profile = {
  education?: string;
  major?: string;
  skills?: string[];
  experiences?: string[];
  leadership?: string;
  strengths?: string[];
  areas_to_improve?: string[];
  recommended_careers?: Array<{ title: string; match: string; reason: string }>;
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

export default function CareerProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [resume, setResume] = useState<ResumeMeta | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    const savedResume = readJson<ResumeMeta>(RESUME_KEY);
    const savedProfile = readJson<Profile>(PROFILE_KEY);

    setUser(currentUser);
    setResume(savedResume);
    setProfile(savedProfile);
    setReady(true);
  }, [router]);

  const hasResume = useMemo(() => Boolean(resume?.resumeId), [resume]);
  const resumeLabel = resume?.originalFileName || resume?.fileName || "Resume";

  async function handleGenerate() {
    setLoading(true);
    setStatus("Analyzing your resume with AI...");

    try {
      const response = await fetch("/api/career-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user, resume }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate profile.");
      }

      writeJson(PROFILE_KEY, data.profile);
      setProfile(data.profile);
      setStatus("Career profile generated successfully");
    } catch (error: any) {
      setStatus(error.message || "Unable to analyze resume right now.");
    } finally {
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading career profile...
        </div>
      </main>
    );
  }

  if (!hasResume) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Career Profile
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Please upload your resume first</h1>
          <button
            type="button"
            onClick={() => router.push("/resume-upload")}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Go to Resume Upload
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
            AI Career Profile
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Welcome, {user?.name}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Resume detected: {resumeLabel}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Generating..." : "Generate Career Profile"}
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

        {profile ? (
          <div className="grid gap-6">
            <ProfileSection title="Personal Overview">
              <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Education</span>
                  <span className="mt-1 block text-white">{profile.education}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Major</span>
                  <span className="mt-1 block text-white">{profile.major}</span>
                </div>
              </div>
            </ProfileSection>

            <ProfileSection title="Skills">
              <div className="flex flex-wrap gap-3">
                {profile.skills?.map((skill) => (
                  <span key={skill} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">
                    {skill}
                  </span>
                ))}
              </div>
            </ProfileSection>

            <ProfileSection title="Experience Summary">
              <ul className="grid gap-3 text-sm text-slate-300">
                {profile.experiences?.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-slate-300">{profile.leadership}</p>
            </ProfileSection>

            <div className="grid gap-6 lg:grid-cols-2">
              <ProfileSection title="Strengths">
                <div className="grid gap-3">
                  {profile.strengths?.map((item) => (
                    <div key={item} className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                      {item}
                    </div>
                  ))}
                </div>
              </ProfileSection>

              <ProfileSection title="Areas to Improve">
                <div className="grid gap-3">
                  {profile.areas_to_improve?.map((item) => (
                    <div key={item} className="rounded-2xl border border-amber-400/15 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
                      {item}
                    </div>
                  ))}
                </div>
              </ProfileSection>
            </div>

            <ProfileSection title="Recommended Careers">
              <div className="grid gap-4 md:grid-cols-2">
                {profile.recommended_careers?.map((career) => (
                  <div key={career.title} className="rounded-3xl border border-white/10 bg-slate-950/30 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold text-white">{career.title}</h3>
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                        Match: {career.match}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{career.reason}</p>
                  </div>
                ))}
              </div>
            </ProfileSection>
          </div>
        ) : null}
      </div>
    </main>
  );
}
