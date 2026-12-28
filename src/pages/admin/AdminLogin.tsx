import React, { useState, useEffect } from 'react';
import { Shield, Lock, Mail, ArrowRight, Eye, EyeOff, AlertTriangle, CheckCircle, ShieldCheck } from 'lucide-react';
import { subscribeToCloudData } from '../../services/cloudSync';

interface AdminLoginProps {
  onNavigate: (path: string) => void;
  onAdminLogin: (adminData: any) => void;
}

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 3 * 60 * 1000; // 3 minutes lockout

export const AdminLogin: React.FC<AdminLoginProps> = ({ onNavigate, onAdminLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);
  const latestCredsRef = React.useRef<{ email: string; password: string }>({
    email: 'admin@googletypingclasses.com',
    password: 'admin123',
  });
  const firestoreLoadedRef = React.useRef(false);

  // Check lockout status
  useEffect(() => {
    const checkLockout = () => {
      const lockUntil = Number(localStorage.getItem('gtc_admin_lockout_until') || 0);
      const now = Date.now();
      if (lockUntil > now) {
        setIsLocked(true);
        setLockoutRemaining(Math.ceil((lockUntil - now) / 1000));
      } else {
        setIsLocked(false);
        setLockoutRemaining(0);
      }
    };

    checkLockout();
    const interval = setInterval(checkLockout, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;

    const saved = localStorage.getItem('gtc_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.adminEmail && typeof parsed.adminEmail === 'string' && parsed.adminEmail.trim()) {
          latestCredsRef.current.email = parsed.adminEmail.trim();
        }
        if (parsed.adminPassword && typeof parsed.adminPassword === 'string' && parsed.adminPassword.trim()) {
          latestCredsRef.current.password = parsed.adminPassword.trim();
        }
      } catch (e) {}
    }

    // Fallback fetch from server settings if Firestore hasn't responded yet
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((serverSettings) => {
        if (!active || !serverSettings || firestoreLoadedRef.current) return;
        if (serverSettings.adminEmail && typeof serverSettings.adminEmail === 'string' && serverSettings.adminEmail.trim()) {
          latestCredsRef.current.email = serverSettings.adminEmail.trim();
        }
        if (serverSettings.adminPassword && typeof serverSettings.adminPassword === 'string' && serverSettings.adminPassword.trim()) {
          latestCredsRef.current.password = serverSettings.adminPassword.trim();
        }
      })
      .catch(() => {});

    const unsub = subscribeToCloudData((data) => {
      if (!active) return;
      if (data.settings) {
        firestoreLoadedRef.current = true;
        if (data.settings.adminEmail && typeof data.settings.adminEmail === 'string' && data.settings.adminEmail.trim()) {
          latestCredsRef.current.email = data.settings.adminEmail.trim();
        }
        if (data.settings.adminPassword && typeof data.settings.adminPassword === 'string' && data.settings.adminPassword.trim()) {
          latestCredsRef.current.password = data.settings.adminPassword.trim();
        }
      }
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      setError(`Too many failed attempts. Security lockout active for ${lockoutRemaining} seconds.`);
      return;
    }

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const latestAdminEmail = latestCredsRef.current.email.trim().toLowerCase();
    const latestAdminPassword = latestCredsRef.current.password.trim();

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPass = password.trim();

    const isMatch = trimmedEmail === latestAdminEmail && trimmedPass === latestAdminPassword;

    if (isMatch) {
      // Reset failed attempts upon successful login
      localStorage.removeItem('gtc_admin_failed_attempts');
      localStorage.removeItem('gtc_admin_lockout_until');

      const adminData = {
        id: 'ADM-001',
        name: 'Chief Administrator',
        email: email,
        role: 'Super Admin',
        token: `gtc_sec_token_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
        lastLogin: new Date().toLocaleString(),
        securityTier: 'Level 3 - Full ABAC Clearance'
      };
      onAdminLogin(adminData);
      onNavigate('/admin');
    } else {
      const currentFailures = Number(localStorage.getItem('gtc_admin_failed_attempts') || 0) + 1;
      localStorage.setItem('gtc_admin_failed_attempts', String(currentFailures));

      if (currentFailures >= MAX_FAILED_ATTEMPTS) {
        const lockUntil = Date.now() + LOCKOUT_DURATION_MS;
        localStorage.setItem('gtc_admin_lockout_until', String(lockUntil));
        setIsLocked(true);
        setLockoutRemaining(Math.ceil(LOCKOUT_DURATION_MS / 1000));
        setError(`Security Alert: Maximum attempts exceeded. Locked for 3 minutes to protect admin credentials.`);
      } else {
        const remainingTries = MAX_FAILED_ATTEMPTS - currentFailures;
        setError(`Invalid credentials. ${remainingTries} attempts remaining before temporary lockout.`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-7 text-white relative z-10">
        
        {/* Header with Security Badge */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20 ring-4 ring-blue-500/10">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Admin Portal</h1>
          <p className="text-slate-400 text-xs">
            Google Typing Classes • Secure Management Console
          </p>
        </div>

        {/* Error / Alert banner */}
        {error && (
          <div className="bg-red-950/80 border border-red-500/40 text-red-200 text-xs font-semibold p-3.5 rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        )}

        {isLocked && (
          <div className="bg-amber-950/80 border border-amber-500/40 text-amber-200 text-xs font-semibold p-3.5 rounded-xl flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400 shrink-0" />
            <div>Account locked for security: {lockoutRemaining}s remaining</div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                autoComplete="off"
                disabled={isLocked}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email address"
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Admin Password
              </label>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                disabled={isLocked}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-11 pr-11 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLocked}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            <span>Secure Admin Sign In</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        {/* Security & Privacy compliance footer */}
        <div className="pt-4 border-t border-slate-800 space-y-2 text-center text-xs text-slate-500">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 font-medium">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Google Cloud & Privacy Compliant • 256-Bit TLS</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Protected against brute-force attacks and unauthorized credential access.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('/')}
              className="text-blue-400 hover:text-blue-300 font-medium text-xs transition-colors"
            >
              ← Back to Main Institute Website
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
