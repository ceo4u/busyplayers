import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  User,
  XCircle,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_CHARS_REGEX = /^[A-Za-z\d@$!%*?&]+$/;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthSession } = useAuth();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resending, setResending] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (step === 'otp') {
      window.setTimeout(() => otpInputRefs.current[0]?.focus(), 50);
    }
  }, [step]);

  const passwordChecks = useMemo(
    () => [
      { id: 'len', label: 'At least 8 characters', met: password.length >= 8 },
      { id: 'upper', label: '1 uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
      { id: 'lower', label: '1 lowercase letter (a-z)', met: /[a-z]/.test(password) },
      { id: 'num', label: '1 number (0-9)', met: /\d/.test(password) },
      { id: 'special', label: '1 special character (@$!%*?&)', met: /[@$!%*?&]/.test(password) },
    ],
    [password]
  );

  const hasUnsupportedChar = password.length > 0 && !ALLOWED_CHARS_REGEX.test(password);
  const isPasswordValid = STRONG_PASSWORD_REGEX.test(password);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isFormReady =
    fullName.trim().length >= 2 && isEmailValid && isPasswordValid && passwordsMatch;

  const otpCode = otpDigits.join('');
  const isOtpReady = /^\d{6}$/.test(otpCode);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !isFormReady) return;
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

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
        const msg = data.error || 'Could not send verification code. Please try again.';
        setErrorMsg(msg);
        toastError('Registration error', msg);
        return;
      }

      setOtpDigits(['', '', '', '', '', '']);
      setResendCooldown(60);
      setStep('otp');
      success('Verification code sent!', `Check ${cleanEmail} for your 6-digit OTP.`);
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpDigitChange = (index: number, rawValue: string) => {
    const clean = rawValue.replace(/\D/g, '');
    if (!clean) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, 6).split('');
      setOtpDigits((prev) => {
        const next = [...prev];
        pasted.forEach((digit, offset) => {
          if (index + offset < 6) {
            next[index + offset] = digit;
          }
        });
        return next;
      });
      const focusIdx = Math.min(index + pasted.length, 5);
      otpInputRefs.current[focusIdx]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      otpInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedDigits) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    pastedDigits.split('').forEach((digit, idx) => {
      next[idx] = digit;
    });
    setOtpDigits(next);
    otpInputRefs.current[Math.min(pastedDigits.length - 1, 5)]?.focus();
  };

  const handleResendOtp = async () => {
    if (resending || resendCooldown > 0) return;
    setErrorMsg('');
    setResending(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: cleanEmail,
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || 'Could not resend OTP.';
        setErrorMsg(msg);
        toastError('Resend failed', msg);
        return;
      }

      setOtpDigits(['', '', '', '', '', '']);
      setResendCooldown(60);
      otpInputRefs.current[0]?.focus();
      success('New OTP sent!', `We sent a fresh 6-digit code to ${cleanEmail}.`);
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !isOtpReady) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: cleanEmail,
          otp: otpCode,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || 'Invalid or expired verification code.';
        setErrorMsg(msg);
        toastError('Verification failed', msg);
        return;
      }

      setAuthSession(data.user, data.token);
      const firstName = String(data.user?.fullName || fullName).trim().split(' ')[0];
      success(
        'Email verified!',
        `Welcome to Busy Players, ${firstName}. You unlocked 250 Board Credits.`
      );
      navigate('/onboarding');
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[480px] bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-6 sm:p-9">
          {step === 'form' ? (
            <>
              <div className="mb-6">
                <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0284C7] text-[12px] font-semibold px-3 py-1 mb-2">
                  Step 1 of 2 &bull; +250 Credits on Verification
                </span>
                <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
                  Create your Busy Players account
                </h1>
                <p className="text-[13.5px] text-[#4B5563] mt-1">
                  Verify your email to claim your profile handle and 250 welcome credits.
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

              <form onSubmit={handleRegisterSubmit} className="space-y-4">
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
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      required
                      className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-10 text-[15px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Live Password Validation Indicators */}
                  <div className="mt-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] p-3 space-y-1.5">
                    {passwordChecks.map((rule) => (
                      <div
                        key={rule.id}
                        className={`flex items-center gap-2 text-[12px] font-medium transition-colors ${
                          rule.met
                            ? 'text-emerald-700'
                            : password.length > 0
                              ? 'text-red-600'
                              : 'text-[#4B5563]'
                        }`}
                      >
                        {rule.met ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle
                            className={`w-3.5 h-3.5 shrink-0 ${
                              password.length > 0 ? 'text-red-500' : 'text-gray-400'
                            }`}
                          />
                        )}
                        <span>{rule.label}</span>
                      </div>
                    ))}
                    {hasUnsupportedChar && (
                      <div className="flex items-center gap-2 text-[12px] font-medium text-red-600 pt-0.5">
                        <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span>Only letters, numbers, and @$!%*?& characters are allowed</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-confirm-password" className="block text-[13px] font-semibold text-[#111827] mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      required
                      className={`w-full bg-white border rounded-lg py-2.5 pl-10 pr-10 text-[15px] text-[#111827] focus:outline-none focus:ring-2 ${
                        confirmPassword.length === 0
                          ? 'border-gray-300 focus:border-[#0284C7] focus:ring-[#0284C7]/15'
                          : passwordsMatch
                            ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/15'
                            : 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((s) => !s)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword.length > 0 && (
                    <p
                      className={`mt-1.5 flex items-center gap-1.5 text-[12px] font-medium ${
                        passwordsMatch ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {passwordsMatch ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Passwords match</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-red-500" />
                          <span>Passwords do not match</span>
                        </>
                      )}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting || !isFormReady}
                  className="w-full py-3 rounded-lg bg-black hover:bg-[#1f2937] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:hover:scale-100 text-white font-semibold text-[15px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Verification Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Verification Code</span>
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
            </>
          ) : (
            <>
              <div className="mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep('form');
                  }}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0284C7] hover:underline mb-4"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Edit registration details
                </button>

                <div className="w-12 h-12 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>

                <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
                  Verify your email
                </h1>
                <p className="text-[13.5px] text-[#4B5563] mt-1">
                  Enter the 6-digit verification code sent to{' '}
                  <strong className="text-[#111827]">{email.trim().toLowerCase()}</strong>. It expires in 10 minutes.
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

              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block text-[13px] font-semibold text-[#111827] mb-2">
                    6-Digit OTP Code
                  </label>
                  <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpInputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={1}
                        aria-label={`OTP digit ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        className="w-full h-12 sm:h-14 text-center text-[22px] font-bold text-[#111827] bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || !isOtpReady}
                  className="w-full py-3 rounded-lg bg-black hover:bg-[#1f2937] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:hover:scale-100 text-white font-semibold text-[15px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify &amp; Claim 250 Credits</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-[13px]">
                <span className="text-[#4B5563]">Didn&apos;t receive the code?</span>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resending || resendCooldown > 0}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:text-[#0369A1] disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                  {resending
                    ? 'Sending...'
                    : resendCooldown > 0
                      ? `Resend OTP in ${resendCooldown}s`
                      : 'Resend OTP'}
                </button>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};
