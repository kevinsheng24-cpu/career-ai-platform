import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import ResumeUploader from "../components/ResumeUploader";
import { getCurrentUser } from "../lib/auth";

type User = {
  name?: string;
};

export default function ResumeUploadPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser() as User | null;

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    setUser(currentUser);
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 text-white">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-10 text-sm text-slate-300 shadow-2xl shadow-black/20 backdrop-blur-xl">
          Loading resume uploader...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Resume Upload
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Welcome, {user?.name}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Upload your PDF resume so we can prepare it for future AI analysis.
          </p>
        </header>

        <ResumeUploader />

        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </main>
  );
}
