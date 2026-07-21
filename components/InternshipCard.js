export default function InternshipCard({ internship }) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.06]">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
              {internship.industry}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{internship.company}</h3>
            <p className="mt-1 text-sm text-slate-300">{internship.position}</p>
          </div>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
            Match Score: {internship.match_score}%
          </span>
        </div>

        <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Location</span>
            <span className="mt-1 block text-white">{internship.location}</span>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Duration</span>
            <span className="mt-1 block text-white">{internship.duration}</span>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3">
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-400">Career Type</span>
            <span className="mt-1 block text-white">{internship.industry}</span>
          </div>
        </div>

        <p className="text-sm leading-6 text-slate-300">{internship.reason}</p>

        <div>
          <p className="text-sm font-medium text-white">Skills to improve</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {internship.missing_skills && internship.missing_skills.length > 0 ? internship.missing_skills.map((skill) => (
              <span key={skill} className="rounded-full border border-amber-400/15 bg-amber-400/10 px-3 py-1 text-xs text-amber-100">
                {skill}
              </span>
            )) : (
              <span className="rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                Strong match with current skills
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
