import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import AlumniCard from "../components/AlumniCard";
import { getCurrentUser } from "../lib/auth";
import { alumni } from "../data/alumni";
import { matchAlumni } from "../lib/alumniMatching";

const PROFILE_KEY = "career-ai-profile";
const ROADMAP_KEY = "career-ai-roadmap";
const ALUMNI_KEY = "career-ai-alumni";

type Profile = {
  careerInterest?: string;
  skills?: string[];
  strengths?: string[];
  recommended_careers?: Array<{ title: string }>;
};

type Roadmap = {
  career_goal?: string;
  timeline?: Array<{ skills?: string[] }>;
};

type AlumniRecommendation = {
  name: string;
  university: string;
  company: string;
  position: string;
  industry: string;
  match_score: number;
  reason: string;
};

type AlumniMessage = {
  name: string;
  message: string;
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

function buildMessage(person: AlumniRecommendation, profile: Profile | null) {
  const careerInterest = profile?.careerInterest || "your career goals";
  return `Hi ${person.name},\n\nI noticed that you are currently working in ${person.industry.toLowerCase()} at ${person.company}. I am a student interested in ${careerInterest.toLowerCase()} and would love to learn about your career journey, advice for students, and how you approached your transition into this field.\n\nIf you have time for a quick coffee chat, I would really appreciate the opportunity to connect.\n\nThank you so much!`;
}

export default function AlumniPage() {
  const router = useRouter();
  const [user, setUser] = useState<unknown>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [recommendations, setRecommendations] = useState<AlumniRecommendation[]>([]);
  const [selectedMessage, setSelectedMessage] = useState("");
  const [ready, setReady] = useState(false);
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
  const hasRoadmap = useMemo(() => Boolean(roadmap), [roadmap]);

  function handleGenerate() {
    const matched = matchAlumni({ profile, roadmap, alumni }).slice(0, 6) as AlumniRecommendation[];
    writeJson(ALUMNI_KEY, matched);
    setRecommendations(matched);
    setStatus("Recommended alumni generated successfully");
  }

  function handleGenerateMessage(person: AlumniRecommendation) {
    const message = buildMessage(person, profile);
    setSelectedMessage(message);
    writeJson(`${ALUMNI_KEY}-message`, {
      name: person.name,
      message,
    } satisfies AlumniMessage);
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading alumni recommendations...
        </div>
      </main>
    );
  }

  if (!hasProfile) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Alumni Networking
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
            Alumni Networking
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
            Alumni Networking
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Recommended Alumni For Coffee Chat
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Find alumni aligned with your career goals and practice outreach.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Generate Alumni Matches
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
            {recommendations.map((person: AlumniRecommendation) => (
              <AlumniCard
                key={`${person.name}-${person.company}`}
                alumni={person}
                onGenerateMessage={handleGenerateMessage}
              />
            ))}
          </section>
        ) : (
          <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-300 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
            Click <span className="text-white">Generate Alumni Matches</span> to create personalized recommendations.
          </section>
        )}

        {selectedMessage ? (
          <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
              Coffee Chat Message
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Personalized LinkedIn message</h2>
            <pre className="mt-5 whitespace-pre-wrap rounded-3xl border border-white/10 bg-slate-950/40 p-5 text-sm leading-6 text-slate-200">
              {selectedMessage}
            </pre>
          </section>
        ) : null}
      </div>
    </main>
  );
}
