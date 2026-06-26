import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/ui/Button";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.email, form.password);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Column: Form Canvas */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 bg-gray-50/50">
        <div className="w-full max-w-md mx-auto">
          {/* Logo Badge */}
          <div className="mb-10">
            <span className="text-xs font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase">
              TravelEase Portal
            </span>
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            Sign in to access your curated coastal adventures and itineraries.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Password
                </label>
                <a href="#forgot" className="text-xs font-medium text-emerald-700 hover:underline">
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-emerald-800 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-emerald-950/10 hover:bg-emerald-900 active:scale-[0.99] transition-all text-sm pt-4"
            >
              Sign In to Dashboard
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            New to our platform?{" "}
            <Link to="/register" className="text-emerald-700 font-bold hover:text-emerald-900 transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Column: Premium Visual Panel (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-deep relative overflow-hidden items-center justify-center p-12">
        {/* Dynamic Abstract Geometric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-tr from-deep via-emerald-950 to-ocean opacity-90" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

        {/* Content Box Overlay */}
        <div className="relative z-10 max-w-md text-center border border-white/10 bg-white/5 backdrop-blur-md p-8 rounded-3xl shadow-2xl">
          <span className="text-3xl block mb-4">🏝️</span>
          <h2 className="text-2xl font-bold text-white mb-3">Unforgettable Destinations</h2>
          <p className="text-sky-100/70 text-sm leading-relaxed">
            "The coastal air, pristine beaches, and personalized local guides made our excursion effortless."
          </p>
          <div className="mt-4 flex justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </div>
  );
}
