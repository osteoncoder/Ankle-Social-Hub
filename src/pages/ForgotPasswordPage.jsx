import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { useHub } from '../context/HubContext';

export default function ForgotPasswordPage() {
  const { addToast } = useHub();
  const [email, setEmail] = useState('dwayne@anklegaming.io');
  const [sent, setSent] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSent(true);
    addToast('Simulated Reset Link Generated', `Preview instructions displayed for ${email}.`);
  };

  return (
    <div className="min-h-screen sociafy-ambient-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-[30px] border border-[#EFECE9] shadow-shell p-7 sm:p-9">
        <div className="mb-6">
          <BrandLogo to="/" size="md" showProductTag />
        </div>

        {!sent ? (
          <>
            <h1 className="text-2xl font-extrabold text-[#18181B] tracking-tight">
              Reset your password
            </h1>
            <p className="text-sm text-[#71717A] mt-1 mb-6">
              Enter your Ankle Social Hub email address and we’ll simulate a password recovery link.
            </p>

            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                  Account Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@anklegaming.io"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm focus:outline-none focus:bg-white focus:border-[#F98748]"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="w-full btn-coral py-3 text-sm font-bold">
                Send Recovery Link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-2 space-y-4 animate-fadeUp">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EAFBF0] text-[#1E9E52] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-extrabold text-[#18181B]">Check your inbox (Demo)</h2>
            <p className="text-xs text-[#52525B] leading-relaxed">
              In production, a one-time reset token would be emailed to{' '}
              <strong className="text-[#18181B]">{email}</strong>. Since this build is frontend-only, you can jump straight back to login.
            </p>
            <button
              type="button"
              onClick={() => addToast('Recovery Link Re-sent (Demo)', `Simulated email re-triggered for ${email}.`)}
              className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Resend simulated email
            </button>
          </div>
        )}

        <div className="mt-7 pt-5 border-t border-[#F2EFEA] flex items-center justify-between text-xs">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-bold text-[#52525B] hover:text-[#18181B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign in
          </Link>
          <Link to="/dashboard" className="font-bold text-[#F98748] hover:underline">
            Skip to Demo Hub →
          </Link>
        </div>
      </div>
    </div>
  );
}
