import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Lock, Mail, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthSession } = useAuth();
  const { success, error: toastError } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          full_name: cleanName,
          email: cleanEmail,
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || 'Registration failed. Please try again.';
        setErrorMsg(msg);
        toastError('Registration failed', msg);
        return;
      }

      setAuthSession(data.user, data.token);
      success('Account created!', `Welcome to Busy Players, ${data.user.fullName.split(' ')[0]}. You got 250 credits.`);
      navigate('/onboarding');
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F7]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[460px] bg-white rounded-2xl border border-gray-200 shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-6 sm:p-9">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0284C7] text-[12px] font-semibold px-3 py-1 mb-2">
              Step 1 of 2 &bull; +250 Signup Credits
            </span>
            <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
              Create your Busy Players account
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              Reserve your unique profile handle and claim 250 welcome credits.
            </p>
          </div>

          {errorMsg && (
            <div
              key={errorMsg}
              className="animate-error-shake mb-4 rounded-lg bg-red-50 border border-[#B91C1C] px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="First and Last Name"
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white font-semibold text-[15px] transition-[transform,colors] duration-[90ms] active:scale-[0.97] flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Continue to Profile Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-[13px] text-gray-500 text-center mt-5">
            Already registered?{' '}
            <Link to="/signin" className="text-[#0284C7] font-semibold hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
