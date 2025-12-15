import { useState } from "react";

export default function Login({ onSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!isSignup) {
        const res = await fetch("/api/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (res.ok) {
          const user = {
            uid: data.uid,
            email: data.email,
            role: data.role,
            name: data.name,
          };

          if (remember) {
            localStorage.setItem("user", JSON.stringify(user));
          }

          if (onSuccess) onSuccess(user);
        } else {
          setError(
            data.error || "Login failed. Please check your email and password."
          );
        }
      } else {
        const res = await fetch("/api/register/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          setIsSignup(false);
          setPassword("");
          setError("Account created. Please log in.");
        } else {
          setError(data.error || "Error creating account.");
        }
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleForgotSubmit(e) {
    e.preventDefault();
    setShowForgot(false);
  }

  return (
    <div className="min-h-screen flex bg-white">
      {/* LEFT: Login Form */}
      <div className="flex-1 flex flex-col justify-center py-10 px-4 sm:px-6 lg:flex-none lg:px-16 xl:px-20">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {/* Brand Header */}
          <div className="mb-8">
            <a href="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center group-hover:shadow-lg transition-all">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-green-700">AMAC</span>
                <span className="text-xs text-green-600 uppercase tracking-wider font-medium">
                  Africa Mega Agri
                </span>
              </div>
            </a>

            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {isSignup ? "Join AMAC" : "Welcome to AMAC"}
            </h1>
            <p className="text-slate-600">
              {isSignup
                ? "Start trading agricultural commodities with verified buyers and suppliers."
                : "Access your agricultural marketplace account and manage trades seamlessly."}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
              {error}
            </div>
          )}

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder={isSignup ? "Create a strong password" : "Enter your password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            {!isSignup && (
              <div className="flex items-center justify-between text-sm pt-1">
                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 text-green-600 border-slate-300 rounded cursor-pointer"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="text-green-600 hover:text-green-700 font-medium transition"
                  onClick={() => setShowForgot(true)}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3 text-sm font-bold rounded-lg text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-60 transition-all shadow-md hover:shadow-lg"
            >
              {loading && (
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-r-transparent" />
              )}
              <span>
                {loading
                  ? isSignup
                    ? "Creating account..."
                    : "Signing in..."
                  : isSignup
                  ? "Create Account"
                  : "Sign In"}
              </span>
            </button>

            {/* Toggle between Login and Signup */}
            <p className="text-center text-sm text-slate-600 pt-2">
              {isSignup ? (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignup(false);
                      setError("");
                    }}
                    className="text-green-600 font-semibold hover:text-green-700 transition"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignup(true);
                      setError("");
                    }}
                    className="text-green-600 font-semibold hover:text-green-700 transition"
                  >
                    Sign up
                  </button>
                </>
              )}
            </p>

            <a
              href="/"
              className="block text-center text-sm text-slate-600 hover:text-slate-900 transition pt-2"
            >
              ← Back to homepage
            </a>
          </form>
        </div>
      </div>

      {/* RIGHT: Hero Section with Image */}
      <div className="hidden lg:flex relative w-0 flex-1 bg-gradient-to-br from-green-600 via-green-700 to-slate-900 flex-col justify-between">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/trade3.jfif')",
            backgroundPosition: "center"
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/80 via-green-700/80 to-slate-900/80" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center p-12">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Transform Agricultural Trade
            </h2>
            <p className="text-green-50 text-lg mb-8 leading-relaxed">
              AMAC connects the entire agricultural value chain—from farm aggregation to global export—in one unified, trust-enhanced marketplace.
            </p>

            {/* Features List */}
            <div className="space-y-3 mb-8">
              <FeatureItem icon="✓" text="Real-time auctions with transparent pricing" />
              <FeatureItem icon="✓" text="CMA warehouse receipts for financing" />
              <FeatureItem icon="✓" text="DHL-integrated cold-chain logistics" />
              <FeatureItem icon="✓" text="Multi-currency settlements" />
              <FeatureItem icon="✓" text="Complete audit trail & compliance" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold text-white">50+</div>
                <p className="text-sm text-green-100">Verified Suppliers</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100+</div>
                <p className="text-sm text-green-100">Active Buyers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="relative z-10 p-8 text-center border-t border-white/10">
          <p className="text-green-100 text-sm">
            Trusted by Kenyan farmers, exporters, and financial institutions
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(e) =>
            e.target === e.currentTarget && setShowForgot(false)
          }
        >
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 relative animate-fadeIn">
            <button
              onClick={() => setShowForgot(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl leading-none"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Reset Password
            </h2>
            <p className="text-slate-600 mb-6">
              Enter your email to receive password reset instructions.
            </p>

            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  required
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg"
              >
                Send Reset Link
              </button>

              <button
                type="button"
                onClick={() => setShowForgot(false)}
                className="w-full py-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 text-white text-sm">
      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-400 flex items-center justify-center font-bold text-green-900 text-xs">
        {icon}
      </div>
      {text}
    </div>
  );
}
