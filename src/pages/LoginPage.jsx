import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { useHub } from '../context/HubContext';

export default function LoginPage() {
  const { updateUser, addToast } = useHub();
  const navigate = useNavigate();

  const [email, setEmail] = useState('dwayne@anklegaming.io');
  const [password, setPassword] = useState('••••••••••••');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    setTimeout(() => {
      updateUser({ email });
      addToast('Signed In (Demo Session)', 'Welcome back to Ankle Social Hub.');
      navigate('/dashboard');
    }, 350);
  };

  return (
    <div className="min-h-screen sociafy-ambient-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-[#FDFCFB] rounded-[30px] border border-white shadow-shell overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Brand Column */}
        <div className="hidden lg:flex lg:col-span-5 promo-aurora-card p-8 flex-col justify-between border-r border-[#EFECE9]">
          <BrandLogo to="/" size="md" showProductTag />

          <div className="space-y-4 my-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#ECE8E3] text-[11px] font-bold text-[#EA6A24]">
              <Sparkles className="w-3.5 h-3.5" />
              Ankle Gaming Social Suite
            </span>
            <h2 className="text-2xl font-extrabold text-[#18181B] leading-snug">
              Schedule, customize &amp; measure 5 social networks in one hub.
            </h2>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Built for creators, esports studios, and marketing pods. Inspect live previews, calendar queues, and comment sentiment effortlessly.
            </p>
          </div>

          <div className="bg-white/85 rounded-2xl p-4 border border-[#EFECE9] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
              <ShieldCheck className="w-4 h-4 text-[#22A958]" />
              Frontend Demo Auth Mode
            </div>
            <p className="text-[11px] text-[#71717A] leading-relaxed">
              No external OAuth or server credentials are sent in this frontend build. Ready for future JWT/SSO backend wiring.
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-6 sm:p-10 bg-white">
          <div className="lg:hidden mb-6">
            <BrandLogo to="/" size="md" showProductTag />
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-[#18181B] tracking-tight">Welcome back</h1>
            <p className="text-sm text-[#71717A] mt-1">
              Sign in to manage your Ankle Social Hub workspace
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Work Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@anklegaming.io"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm text-[#18181B] focus:outline-none focus:bg-white focus:border-[#F98748]"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#3F3F46]">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-[#F98748] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm text-[#18181B] focus:outline-none focus:bg-white focus:border-[#F98748]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E8E98] hover:text-[#18181B]"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#52525B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-zinc-300 text-[#F98748] focus:ring-[#F98748]"
                />
                Keep me signed in on this browser
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-coral py-3 text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              {submitting ? 'Opening Workspace...' : 'Sign In to Workspace'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#EFECE9]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8E8E98]">
              Or Instant Preview
            </span>
            <div className="h-px flex-1 bg-[#EFECE9]" />
          </div>

          <button
            type="button"
            onClick={() => {
              addToast('Demo Workspace Loaded', 'Signed in as Dwayne Tatum · Ankle Gaming.');
              navigate('/dashboard');
            }}
            className="w-full btn-soft py-2.5 text-xs font-bold flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#F98748]" />
            One-Click Ankle Gaming Demo Login
          </button>

          <p className="mt-6 text-center text-xs text-[#71717A]">
            New to Ankle Social Hub?{' '}
            <Link to="/register" className="font-bold text-[#F98748] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
