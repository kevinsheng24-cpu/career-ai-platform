export default function RoadmapTimeline({ timeline }) {
  return (
    <div className="space-y-4">
      {timeline.map((item, index) => (
        <div key={item.year} className="relative pl-6">
          {index !== timeline.length - 1 ? (
            <span className="absolute left-[9px] top-8 h-full w-px bg-white/10" />
          ) : null}
          <div className="absolute left-0 top-1.5 h-5 w-5 rounded-full border border-cyan-400/40 bg-cyan-400/20" />
          <div className="rounded-3xl border border-white/10 bg-slate-950/30 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-xl font-semibold text-white">{item.year}</h3>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                {item.focus}
              </span>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Skills</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Actions</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {item.actions.map((action) => (
                    <li key={action} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2">
                      {action}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Milestones</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 px-3 py-2 text-emerald-100">
                      {milestone}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
