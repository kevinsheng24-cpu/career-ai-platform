export default function AlumniCard({ alumni, onGenerateMessage }) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.06]">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
              {alumni.university}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{alumni.name}</h3>
            <p className="mt-1 text-sm text-slate-300">
              {alumni.company} · {alumni.position}
            </p>
          </div>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
            Match Score: {alumni.match_score}%
          </span>
        </div>

        <p className="text-sm leading-6 text-slate-300">{alumni.reason}</p>

        <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Company</span>
            <span className="mt-1 block text-white">{alumni.company}</span>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Position</span>
            <span className="mt-1 block text-white">{alumni.position}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onGenerateMessage(alumni)}
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
        >
          Generate Coffee Chat Message
        </button>
      </div>
    </article>
  );
}
