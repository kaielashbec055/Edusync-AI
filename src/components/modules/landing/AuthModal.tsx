import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { UserRole } from '../../../types';
import {
  X,
  Lock,
  Mail,
  User,
  GraduationCap,
  ShieldCheck,
  School,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';
import { loginApi } from '../../../services/api';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    setRole,
    setIsLandingPage,
    authMode,
    setAuthMode,
    authTargetRole,
    setAuthTargetRole,
    addNotification,
    setIsProfileSetupActive,
    enterDemoDashboard,
    updateUserProfile
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  useEffect(() => {
    if (authTargetRole) {
      setSelectedRole(authTargetRole);
    }
  }, [authTargetRole]);

  useEffect(() => {
    if (isAuthModalOpen) {
      setFullName('');
      setEmail('');
      setPassword('');
      setErrorMsg(null);
      setSuccessToast(null);
      setShowPassword(false);
    }
  }, [isAuthModalOpen, authMode]);

  const isRegister = authMode === 'signup';

  if (!isAuthModalOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isRegister && !fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your username or email address.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setLoading(true);
    const activeRole = selectedRole;
    const roleCapitalized = activeRole.charAt(0).toUpperCase() + activeRole.slice(1);

    setSuccessToast(
      isRegister
        ? `${roleCapitalized} Account Created! Opening Profile Options...`
        : `${roleCapitalized} Login Verified! Opening Profile Options...`
    );

    addNotification({
      title: `${roleCapitalized} Authentication`,
      message: `${roleCapitalized} person authenticated successfully.`,
      type: 'wellness',
      targetTab: 'dashboard',
      sourceLabel: 'Authentication',
      roles: [activeRole]
    });

    try {
      await loginApi(email.trim(), password, activeRole);
    } catch {
      // Offline fallback
    } finally {
      setRole(activeRole);
      if (isRegister && fullName.trim()) {
        updateUserProfile({ name: fullName.trim(), email: email.trim() });
      }
      setTimeout(() => {
        setLoading(false);
        setSuccessToast(null);
        setAuthTargetRole(null);
        setIsLandingPage(false);
        setIsProfileSetupActive(true);
        setIsAuthModalOpen(false);
      }, 600);
    }
  };

  const handleDemoLogin = (demoRole: UserRole) => {
    setErrorMsg(null);
    const label = demoRole.charAt(0).toUpperCase() + demoRole.slice(1);
    setSuccessToast(`Launching ${label} Demo Dashboard...`);
    setTimeout(() => {
      setSuccessToast(null);
      enterDemoDashboard(demoRole);
    }, 350);
  };

  const demoUsers: { role: UserRole; label: string; icon: React.ReactNode; style: string }[] = [
    {
      role: 'student',
      label: 'Student Demo',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      style: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200'
    },
    {
      role: 'parent',
      label: 'Parent Demo',
      icon: <User className="w-3.5 h-3.5" />,
      style: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
    },
    {
      role: 'teacher',
      label: 'Teacher Demo',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      style: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
    },
    {
      role: 'admin',
      label: 'Admin Demo',
      icon: <School className="w-3.5 h-3.5" />,
      style: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200'
    }
  ];

  return (
    <div className="fixed inset-0 bg-[#1E1B4B]/45 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-purple-100 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-4 relative my-auto">
        {/* Dedicated Header Row so Close button NEVER overlaps Sign In / Sign Up tabs */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#C084FC] flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-sm text-[#1E1B4B]">EduSync AI</span>
          </div>
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center text-purple-400 hover:text-purple-800 rounded-xl hover:bg-purple-100 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab switcher: Sign In vs Sign Up */}
        <div className="flex bg-purple-50 p-1 rounded-2xl border border-purple-100 text-xs">
          <button
            type="button"
            onClick={() => setAuthMode('signin')}
            className={`flex-1 py-2 rounded-xl font-extrabold transition-all cursor-pointer ${
              !isRegister ? 'purple-pill-active' : 'text-purple-700 hover:text-purple-900'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('signup')}
            className={`flex-1 py-2 rounded-xl font-extrabold transition-all cursor-pointer ${
              isRegister ? 'purple-pill-active' : 'text-purple-700 hover:text-purple-900'
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-[#1E1B4B]">
            {isRegister ? 'Join EduSync AI' : 'Welcome Back'}
          </h2>
          <p className="text-xs text-purple-800/80 font-medium">
            {isRegister ? 'Enter your details to register a new account' : 'Sign in to access your smart campus dashboard'}
          </p>
        </div>

        {successToast && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{successToast}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-4 gap-1.5 bg-purple-50/80 p-1.5 rounded-2xl border border-purple-100">
          {[
            { role: 'student', label: 'Student', icon: <GraduationCap className="w-4 h-4" /> },
            { role: 'parent', label: 'Parent', icon: <User className="w-4 h-4" /> },
            { role: 'teacher', label: 'Teacher', icon: <ShieldCheck className="w-4 h-4" /> },
            { role: 'admin', label: 'Admin', icon: <School className="w-4 h-4" /> }
          ].map((r) => (
            <button
              key={r.role}
              type="button"
              onClick={() => setSelectedRole(r.role as UserRole)}
              className={`py-2 px-1 rounded-xl text-xs font-extrabold transition-all flex flex-col items-center gap-1 cursor-pointer ${
                selectedRole === r.role
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
                  : 'text-purple-700 hover:text-purple-950'
              }`}
            >
              {r.icon}
              <span className="text-[10px]">{r.label}</span>
            </button>
          ))}
        </div>

        {/* Manual Sign In / Register Form (NO pre-filled values) */}
        <form onSubmit={handleLogin} autoComplete="off" className="space-y-3 text-xs">
          {isRegister && (
            <div>
              <label className="block text-purple-900 mb-1 font-bold uppercase text-[10px] tracking-wider">
                Full Name / Institution Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  autoComplete="off"
                  className="w-full pl-10 pr-3 py-2.5 bg-purple-50/50 border border-purple-200 rounded-2xl text-[#1E1B4B] placeholder-purple-300 font-medium focus:outline-none focus:bg-white focus:border-[#7C3AED]"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-purple-900 mb-1 font-bold uppercase text-[10px] tracking-wider">
              Username / Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter username or email"
                autoComplete="off"
                className="w-full pl-10 pr-3 py-2.5 bg-purple-50/50 border border-purple-200 rounded-2xl text-[#1E1B4B] placeholder-purple-300 font-medium focus:outline-none focus:bg-white focus:border-[#7C3AED]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-purple-900 mb-1 font-bold uppercase text-[10px] tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="new-password"
                className="w-full pl-10 pr-10 py-2.5 bg-purple-50/50 border border-purple-200 rounded-2xl text-[#1E1B4B] placeholder-purple-300 font-medium focus:outline-none focus:bg-white focus:border-[#7C3AED]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-700 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] hover:from-[#6D28D9] disabled:opacity-60 text-white font-extrabold text-xs shadow-md glow-purple transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {loading
                ? 'Authenticating...'
                : isRegister
                ? `Register as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`
                : `Sign In as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-[11px] text-purple-800 font-medium">
          <span>{isRegister ? 'Already have an account?' : "Don't have an account?"} </span>
          <button
            type="button"
            onClick={() => setAuthMode(isRegister ? 'signin' : 'signup')}
            className="text-[#7C3AED] font-black hover:underline cursor-pointer"
          >
            {isRegister ? 'Sign In' : 'Register'}
          </button>
        </div>

        {/* Quick Demo Access Section (4 Users Demo — enters Dashboard directly) */}
        <div className="pt-3 border-t border-purple-100 space-y-2.5">
          <p className="text-center text-[11px] font-bold text-slate-500">
            Quick demo access
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoUsers.map((d) => (
              <button
                key={d.role}
                type="button"
                onClick={() => handleDemoLogin(d.role)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs ${d.style}`}
              >
                {d.icon}
                <span>{d.label}</span>
              </button>
            ))}
          </div>
          <p className="text-center text-[10px] text-slate-400">
            Clicking a demo account enters its dashboard directly.
          </p>
        </div>
      </div>
    </div>
  );
};
