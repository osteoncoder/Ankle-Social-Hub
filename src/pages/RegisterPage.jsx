import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building2, ArrowRight, Check } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { useHub } from '../context/HubContext';

const ROLES = ['Social Media Manager', 'Esports / Gaming Studio', 'Creator / Streamer', 'Agency Team'];

export default function RegisterPage() {
  const { updateUser, addToast } = useHub();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workspaceName, setWorkspaceName] = useState('Ankle Gaming Creators');
  const [role, setRole] = useState(ROLES[1]);
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const strength = useMemo(() => {
    if (!password) return 0;
    let s = 1;
    if (password.length >= 8) s += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) s += 1;
    if (/[^A-Za-z0-9]/.test(password)) s += 1;
    return s;
  }, [password]);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Choose a password with at least 6 characters.');
      return;
    }
    if (!agreed) {
      setError('Please accept the workspace terms to continue.');
      return;
    }
    setError('');
    updateUser({
      name: name.trim(),
      email: email.trim(),
      workspaceName: workspaceName.trim() || 'Ankle Gaming Workspace',
      role,
    });
    addToast('Workspace Created (Demo)', `Welcome aboard, ${name.trim()}!`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen sociafy-ambient-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white rounded-[30px] border border-[#EFECE9] shadow-shell p-6 sm:p-10">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <BrandLogo to="/" size="md" showProductTag />
          <span className="px-3 py-1 rounded-full bg-[#FFF2EA] text-[#EA6A24] text-xs font-bold">
            Free Studio Sandbox
          </span>
        </div>

        <h1 className="text-2xl font-extrabold text-[#18181B] tracking-tight">
          Create your Ankle Social Hub account
        </h1>
        <p className="text-sm text-[#71717A] mt-1 mb-6">
          Set up your multi-platform dashboard in seconds (local frontend demo mode).
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm focus:outline-none focus:bg-white focus:border-[#F98748]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Work Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@anklegaming.io"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm focus:outline-none focus:bg-white focus:border-[#F98748]"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
              Workspace / Studio Name
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Ankle Gaming Studio"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Team Focus</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                    role === r
                      ? 'bg-[#FFF3EB] border-[#F98748] text-[#9A3412]'
                      : 'bg-[#FAF9F7] border-[#E7E4E0] text-[#52525B] hover:bg-zinc-100'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm focus:outline-none focus:bg-white focus:border-[#F98748]"
                required
              />
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    strength >= bar
                      ? strength <= 2
                        ? 'bg-[#F98748]'
                        : 'bg-[#22A958]'
                      : 'bg-[#ECEAE8]'
                  }`}
                />
              ))}
              <span className="text-[11px] font-semibold text-[#71717A] ml-1">
                {strength === 0 ? 'Add password' : strength <= 2 ? 'Fair' : 'Strong'}
              </span>
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#52525B] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-zinc-300 text-[#F98748] focus:ring-[#F98748]"
            />
            <span>
              I understand this is a frontend UI workspace using simulated demo publishing data.
            </span>
          </label>

          <button
            type="submit"
            className="w-full btn-coral py-3 text-sm font-bold inline-flex items-center justify-center gap-2"
          >
            Create Workspace &amp; Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#F2EFEA] flex flex-wrap items-center justify-between gap-2 text-xs text-[#71717A]">
          <span className="inline-flex items-center gap-1 text-[#1E9E52] font-semibold">
            <Check className="w-3.5 h-3.5" /> Includes all 5 platform integrations in demo
          </span>
          <span>
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#F98748] hover:underline">
              Sign in
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
