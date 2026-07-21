import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import AuthCard from "../components/AuthCard";
import { careerInterests } from "../data/careerInterests";
import { register } from "../lib/auth";

const initialState = {
  name: "",
  email: "",
  password: "",
  university: "",
  major: "",
  graduationYear: "",
  careerInterest: careerInterests[0],
};

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = useMemo(
    () => [
      ["name", "Name"],
      ["email", "Email"],
      ["password", "Password"],
      ["university", "University"],
      ["major", "Major"],
      ["graduationYear", "Graduation Year"],
    ],
    [],
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      register(form);
      router.push("/login");
    } catch (err) {
      setError(err.message || "Unable to register.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-4 py-12 text-white sm:px-6 lg:px-8">
      <AuthCard
        title="Create your account"
        description="Tell us a bit about your background so Career AI can personalize your experience."
      >
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(([name, label]) => (
              <label key={name} className="grid gap-2 text-sm text-slate-200">
                <span>{label}</span>
                <input
                  className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
                  name={name}
                  type={name === "password" ? "password" : "text"}
                  value={form[name]}
                  onChange={handleChange}
                  required
                />
              </label>
            ))}
          </div>

          <label className="grid gap-2 text-sm text-slate-200">
            <span>Career Interest</span>
            <select
              className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50"
              name="careerInterest"
              value={form.careerInterest}
              onChange={handleChange}
              required
            >
              {careerInterests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </label>

          {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>
      </AuthCard>
    </main>
  );
}
