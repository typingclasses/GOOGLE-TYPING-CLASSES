import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Award, 
  Activity, 
  Briefcase, 
  Mail, 
  Bell, 
  Image as ImageIcon, 
  FileText, 
  Shield, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Keyboard,
  ExternalLink,
  ChevronRight,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface AdminLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  adminUser: any;
  onAdminLogout: () => void;
  adminEmail?: string;
  currentAdminPassword?: string;
  onChangeAdminPassword?: (newPassword: string, newEmail?: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ 
  currentPath, 
  onNavigate, 
  adminUser, 
  onAdminLogout,
  adminEmail = 'admin@googletypingclasses.com',
  currentAdminPassword = 'admin123',
  onChangeAdminPassword,
  children 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState(adminEmail);
  const [currentPassInput, setCurrentPassInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passFeedback, setPassFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  const openPasswordModal = () => {
    setEmailInput(adminEmail || 'admin@googletypingclasses.com');
    setCurrentPassInput('');
    setNewPassInput('');
    setConfirmPassInput('');
    setShowCurrentPass(false);
    setShowNewPass(false);
    setShowConfirmPass(false);
    setPassFeedback(null);
    setPasswordModalOpen(true);
    setSidebarOpen(false);
  };

  const handlePasswordModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const activePass = (currentAdminPassword || 'admin123').trim();
    const activeEmail = (adminEmail || 'admin@googletypingclasses.com').trim();
    const cleanEmail = emailInput.trim() || activeEmail;
    const cleanCurrent = currentPassInput.trim();
    const cleanNew = newPassInput.trim();
    const cleanConfirm = confirmPassInput.trim();

    if (!cleanCurrent) {
      setPassFeedback({ type: 'error', message: 'Please enter your current password.' });
      return;
    }
    if (cleanCurrent !== activePass) {
      setPassFeedback({ type: 'error', message: 'Current password is incorrect.' });
      return;
    }
    const emailChanged = cleanEmail.toLowerCase() !== activeEmail.toLowerCase();
    if (!cleanNew && !emailChanged) {
      setPassFeedback({ type: 'error', message: 'Please enter a new password or update the login email.' });
      return;
    }
    if (cleanNew) {
      if (cleanNew.length < 6) {
        setPassFeedback({ type: 'error', message: 'New password must be at least 6 characters long.' });
        return;
      }
      if (cleanNew !== cleanConfirm) {
        setPassFeedback({ type: 'error', message: 'New password and confirm password do not match.' });
        return;
      }
    }

    onChangeAdminPassword?.(cleanNew || activePass, cleanEmail);
    setCurrentPassInput('');
    setNewPassInput('');
    setConfirmPassInput('');
    setPassFeedback({
      type: 'success',
      message: cleanNew
        ? 'Admin password changed successfully! Old password will no longer work.'
        : 'Admin login email updated successfully!',
    });
    setTimeout(() => {
      setPasswordModalOpen(false);
      setPassFeedback(null);
    }, 1800);
  };

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/students', label: 'Students', icon: Users },
    { path: '/admin/courses', label: 'Courses', icon: BookOpen },
    { path: '/admin/results', label: 'Results', icon: Award },
    { path: '/admin/certificates', label: 'Certificates', icon: FileText },
    { path: '/admin/typing-tests', label: 'Typing Tests', icon: Activity },
    { path: '/admin/work-from-home', label: 'Work From Home', icon: Briefcase },
    { path: '/admin/enquiries', label: 'Enquiries', icon: Mail },
    { path: '/admin/announcements', label: 'Announcements', icon: Bell },
    { path: '/admin/media', label: 'Media Library', icon: ImageIcon },
    { path: '/admin/content', label: 'Website Content', icon: FileText },
    { path: '/admin/users', label: 'Admin Users', icon: Shield },
    { path: '/admin/logs', label: 'Activity Logs', icon: History },
    { path: '/admin/settings', label: 'Settings', icon: Settings }
  ];

  const handleNav = (path: string) => {
    onNavigate(path);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-orange-500 flex items-center justify-center text-white shadow-lg">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-white font-extrabold text-base tracking-tight leading-tight">
                GTC <span className="text-blue-400">ADMIN</span>
              </h2>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Management Console</p>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-grow overflow-y-auto px-4 py-6 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-white/70" />}
              </button>
            );
          })}
        </div>

        {/* Bottom Profile & Logout */}
        <div className="p-4 border-t border-slate-800 space-y-2.5 bg-slate-950/50">
          {onChangeAdminPassword && (
            <button
              type="button"
              onClick={openPasswordModal}
              className="w-full bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/30 text-indigo-200 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-indigo-300" />
              <span>Change Password</span>
            </button>
          )}
          <button 
            onClick={() => handleNav('/')}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            <span>View Public Website</span>
          </button>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                {adminUser?.name ? adminUser.name.charAt(0) : 'A'}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-white text-xs font-bold truncate">{adminUser?.name || 'Administrator'}</h4>
                <p className="text-[10px] text-blue-400 font-semibold">{adminUser?.role || 'Super Admin'}</p>
              </div>
            </div>
            <button
              onClick={onAdminLogout}
              className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-800"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Google Typing Classes • Admin Dashboard
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">Tripolia Kathak, Patna, Bihar – 800007</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {onChangeAdminPassword && (
              <button
                type="button"
                onClick={openPasswordModal}
                className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                title="Change Admin Password"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Change Password</span>
              </button>
            )}
            <div className="hidden md:flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live System CMS</span>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-grow p-4 sm:p-8">
          {children}
        </main>
      </div>

      {/* Change Admin Password Modal */}
      {passwordModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base leading-tight">Change Admin Password</h3>
                  <p className="text-[11px] text-indigo-100">Update login credentials securely</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePasswordModalSubmit} autoComplete="off" className="p-6 space-y-4">
              {passFeedback && (
                <div
                  className={`p-3 rounded-xl text-xs font-bold flex items-start gap-2 border ${
                    passFeedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {passFeedback.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  )}
                  <span>{passFeedback.message}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Admin Login Email
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@googletypingclasses.com"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPass ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={currentPassInput}
                    onChange={(e) => setCurrentPassInput(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 pr-10 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPass(!showCurrentPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={newPassInput}
                    onChange={(e) => setNewPassInput(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 pr-10 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPass(!showNewPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassInput}
                    onChange={(e) => setConfirmPassInput(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 pr-10 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPass(!showConfirmPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
