export default function AuthCard({ title, description, children }) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
          Career AI MVP
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">{title}</h1>
        {description ? <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}
