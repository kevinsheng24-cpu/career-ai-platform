export default function DashboardCard({ title, status, description, buttonLabel, onClick }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.06]">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/70">
              {status}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>
          </div>
        </div>

        <p className="mt-4 flex-1 text-sm leading-6 text-slate-300">{description}</p>

        <button
          type="button"
          onClick={onClick}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
