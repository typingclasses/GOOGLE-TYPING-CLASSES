import React, { useState, useEffect, useRef } from 'react';
import { 
  Settings, 
  CheckCircle, 
  Upload, 
  Image as ImageIcon, 
  ExternalLink,
  Send,
  Share2,
  Mail,
  Phone,
  MapPin,
  Lock,
  MessageSquare,
  Trash2,
  Plus,
  Camera,
  Star,
  Eye,
  EyeOff,
  Check,
  Gift,
  AlertCircle,
  Download,
  Copy,
  FileCode
} from 'lucide-react';
import { InstituteSettings } from '../../types';
import { saveAppDataToCloud } from '../../services/cloudSync';
import firebaseConfig from '../../../firebase-applet-config.json';

function resizeImageToDataUrl(file: File, maxWidth = 300, maxHeight = 300, quality = 0.88): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) {
        resolve('');
        return;
      }
      if (file.type.includes('svg')) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const format = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
            resolve(canvas.toDataURL(format, quality));
            return;
          }
        } catch (err) {
          console.warn('Canvas resize fallback', err);
        }
        resolve(dataUrl);
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

interface AdminSettingsProps {
  settings: InstituteSettings;
  onUpdateSettings: (newSet: InstituteSettings) => void;
  onLogAction: (action: string, details: string) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, onUpdateSettings, onLogAction }) => {
  const [form, setForm] = useState<InstituteSettings>(settings);
  const [saved, setSaved] = useState(false);
  const [logoNotice, setLogoNotice] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [heroNotice, setHeroNotice] = useState('');
  const [bannerNotice, setBannerNotice] = useState('');
  const [referralNotice, setReferralNotice] = useState('');
  const [envCopied, setEnvCopied] = useState(false);
  const [envDownloaded, setEnvDownloaded] = useState(false);
  const [heroUploading, setHeroUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  // Success Stories / Feedback state in settings
  const [feedbacks, setFeedbacks] = useState<any[]>(() => {
    const savedFb = localStorage.getItem('gtc_student_feedback');
    if (savedFb) {
      try {
        return JSON.parse(savedFb);
      } catch (e) {}
    }
    return [
      {
        id: 'FB-1',
        name: 'Pooja Kumari',
        course: 'English & Hindi Typing Masterclass',
        achievement: 'Selected in SSC CHSL Typing Test (54 WPM)',
        rating: 5,
        comment: 'Google Typing Classes Patna ka environment aur typing software bilkul exam jaisa hai. Yahan daily practice karne se meri speed 30 se 54 WPM ho gayi aur exam mein pehli baar mein qualify kar gayi!',
        photo: '',
        date: '25 Sep 2026'
      },
      {
        id: 'FB-2',
        name: 'Amit Kumar Singh',
        course: 'ADCA & Stenography Shorthand',
        achievement: 'Bihar Civil Court Stenographer & Typist',
        rating: 5,
        comment: 'Tripolia center par AC lab aur mechanical keyboards par practice karne ka bahut benefit mila. Guru ji ka guidance aur regular speed tests highly effective hain.',
        photo: '',
        date: '20 Sep 2026'
      }
    ];
  });

  const [newFb, setNewFb] = useState({
    name: '',
    course: 'English Typing Masterclass',
    achievement: 'SSC / Court Typing Selected',
    rating: 5,
    comment: '',
    photo: ''
  });
  const [fbSuccess, setFbSuccess] = useState(false);

  const handleFeedbackPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const res = event.target?.result as string;
        if (res) {
          setNewFb({ ...newFb, photo: res });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFb.name || !newFb.comment) {
      alert('Please enter student name and success comment.');
      return;
    }

    const item = {
      id: `FB-${Date.now()}`,
      name: newFb.name,
      course: newFb.course,
      achievement: newFb.achievement,
      rating: Number(newFb.rating),
      comment: newFb.comment,
      photo: newFb.photo,
      date: 'Today'
    };

    const updated = [item, ...feedbacks];
    setFeedbacks(updated);
    localStorage.setItem('gtc_student_feedback', JSON.stringify(updated));
    onLogAction('Success Story Added', `Added student feedback & success story for ${newFb.name}`);

    setNewFb({
      name: '',
      course: 'English Typing Masterclass',
      achievement: 'SSC / Court Typing Selected',
      rating: 5,
      comment: '',
      photo: ''
    });
    setFbSuccess(true);
    setTimeout(() => setFbSuccess(false), 3000);
  };

  const handleDeleteFeedback = (id: string) => {
    if (window.confirm('Are you sure you want to delete this success story?')) {
      const updated = feedbacks.filter(f => f.id !== id);
      setFeedbacks(updated);
      localStorage.setItem('gtc_student_feedback', JSON.stringify(updated));
      onLogAction('Success Story Deleted', `Removed success story ID ${id}`);
    }
  };

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLogoNotice('Reading and saving logo...');
      const resized = await resizeImageToDataUrl(file, 300, 300, 0.9);
      if (!resized) {
        setLogoNotice('Error: Could not read image file.');
        return;
      }
      const updated = { ...form, logoUrl: resized };
      setForm(updated);
      onUpdateSettings(updated);

      try {
        localStorage.setItem('gtc_settings', JSON.stringify(updated));
        fetch('/api/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated)
        }).catch(() => {});
      } catch (err) {}

      setTimeout(() => {
        onLogAction('Logo Updated', `Brand logo updated from file: ${file.name}`);
      }, 150);

      setLogoNotice('Logo updated and saved successfully!');
      setTimeout(() => setLogoNotice(''), 5000);
    } catch (err: any) {
      setLogoNotice('Error processing image: ' + (err?.message || 'unknown'));
    }
  };

  const handleResetLogo = () => {
    const updated = { ...form, logoUrl: '' };
    setForm(updated);
    onUpdateSettings(updated);
    try {
      localStorage.setItem('gtc_settings', JSON.stringify(updated));
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      }).catch(() => {});
    } catch (err) {}

    setTimeout(() => {
      onLogAction('Logo Reset', 'Reset logo to default symbol.');
    }, 150);

    setLogoNotice('Logo reset to default.');
    setTimeout(() => setLogoNotice(''), 3000);
  };

  const handleSavePasswordOnly = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const activePass = (settings.adminPassword || 'admin123').trim();
    const activeEmail = (settings.adminEmail || 'admin@googletypingclasses.com').trim();
    const cleanEmail = (form.adminEmail || activeEmail).trim();
    const cleanCurrent = currentPasswordInput.trim();
    const cleanNew = newPasswordInput.trim();
    const cleanConfirm = confirmPasswordInput.trim();

    if (!cleanCurrent) {
      setPasswordStatus({ type: 'error', message: 'Please enter your current password to continue.' });
      return;
    }
    if (cleanCurrent !== activePass) {
      setPasswordStatus({ type: 'error', message: 'Current password is incorrect.' });
      return;
    }
    const emailChanged = cleanEmail.toLowerCase() !== activeEmail.toLowerCase();
    if (!cleanNew && !emailChanged) {
      setPasswordStatus({ type: 'error', message: 'Enter a new password (min 6 chars) or update the login email.' });
      return;
    }
    if (cleanNew) {
      if (cleanNew.length < 6) {
        setPasswordStatus({ type: 'error', message: 'New password must be at least 6 characters.' });
        return;
      }
      if (cleanNew !== cleanConfirm) {
        setPasswordStatus({ type: 'error', message: 'New password and confirm password do not match.' });
        return;
      }
    }

    const updated = {
      ...form,
      adminEmail: cleanEmail,
      adminPassword: cleanNew || activePass
    };
    setForm(updated);
    onUpdateSettings(updated);
    setCurrentPasswordInput('');
    setNewPasswordInput('');
    setConfirmPasswordInput('');
    onLogAction('Admin Password Updated', `Admin login credentials updated for ${updated.adminEmail}`);
    setPasswordStatus({
      type: 'success',
      message: cleanNew
        ? 'Admin password updated successfully! Old password is now disabled.'
        : 'Admin login email updated successfully!'
    });
    setTimeout(() => setPasswordStatus(null), 5000);
  };

  const handleSaveReferralSettings = () => {
    const rawPercent = Number(form.referralEarningPercent ?? 10);
    const clampedPercent = Number.isFinite(rawPercent) ? Math.min(100, Math.max(0, rawPercent)) : 10;
    const updated: InstituteSettings = {
      ...form,
      referralEnabled: form.referralEnabled !== false,
      referralEarningPercent: clampedPercent,
      referralGiftTitle: (form.referralGiftTitle || 'Referral Gift Reward').trim(),
      referralGiftNote: (form.referralGiftNote || 'Apne doston ko institute refer karein. Har safal admission par aapko gift ke rup me referral earning % diya jayega.').trim(),
    };
    setForm(updated);
    onUpdateSettings(updated);
    onLogAction(
      'Referral Gift Settings Updated',
      `Updated referral gift program: ${updated.referralEnabled ? 'Enabled' : 'Disabled'}, Earning: ${clampedPercent}%`
    );
    setReferralNotice(`✓ Referral Gift Setting saved! (${clampedPercent}% Gift Reward)`);
    setTimeout(() => setReferralNotice(''), 4500);
  };

  const envFileContent = [
    '# Google Typing Classes Patna - Environment Variables (.env)',
    '# Note: Keep private server secrets (like GEMINI_API_KEY) only in your hosting panel.',
    '',
    'NODE_ENV=production',
    'PORT=3000',
    'APP_URL=https://gtclasses.in',
    'VITE_APP_URL=https://gtclasses.in',
    '',
    '# Firebase Web Configuration (Public Client Config)',
    `VITE_FIREBASE_API_KEY=${firebaseConfig.apiKey || ''}`,
    `VITE_FIREBASE_AUTH_DOMAIN=${firebaseConfig.authDomain || ''}`,
    `VITE_FIREBASE_PROJECT_ID=${firebaseConfig.projectId || ''}`,
    `VITE_FIREBASE_STORAGE_BUCKET=${firebaseConfig.storageBucket || ''}`,
    `VITE_FIREBASE_MESSAGING_SENDER_ID=${firebaseConfig.messagingSenderId || ''}`,
    `VITE_FIREBASE_APP_ID=${firebaseConfig.appId || ''}`,
    `VITE_FIREBASE_FIRESTORE_DATABASE_ID=${firebaseConfig.firestoreDatabaseId || ''}`,
    `VITE_FIREBASE_MEASUREMENT_ID=${firebaseConfig.measurementId || ''}`,
    '',
    '# Optional Private Server Secret (fill only on server/Hostinger hPanel if needed)',
    'GEMINI_API_KEY='
  ].join('\n');

  const handleDownloadEnv = () => {
    try {
      const blob = new Blob([envFileContent + '\n'], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = '.env';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onLogAction('ENV Exported', 'Downloaded .env deployment configuration template.');
      setEnvDownloaded(true);
      setTimeout(() => setEnvDownloaded(false), 3500);
    } catch (err) {
      console.error('Failed to download .env', err);
    }
  };

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(envFileContent + '\n');
      setEnvCopied(true);
      setTimeout(() => setEnvCopied(false), 3000);
    } catch (err) {
      try {
        const ta = document.createElement('textarea');
        ta.value = envFileContent + '\n';
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setEnvCopied(true);
        setTimeout(() => setEnvCopied(false), 3000);
      } catch (e) {}
    }
  };

  const handleHeroImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setHeroUploading(true);
        setHeroNotice('Optimizing & uploading hero banner...');
        const optimizedUrl = await resizeImageToDataUrl(file, 1280, 720, 0.82);
        if (optimizedUrl) {
          const updated = { ...form, heroImageUrl: optimizedUrl };
          setForm(updated);
          onUpdateSettings(updated);
          try {
            localStorage.setItem('gtc_settings', JSON.stringify(updated));
            fetch('/api/settings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updated)
            }).catch(() => {});
          } catch (err) {}
          onLogAction('Hero Banner Updated', `Updated homepage hero banner image from ${file.name}`);
          setHeroNotice('✓ Hero Banner saved & applied to live website!');
          setTimeout(() => setHeroNotice(''), 4500);
        }
      } catch (err: any) {
        setHeroNotice('Failed to upload image: ' + (err?.message || 'unknown error'));
      } finally {
        setHeroUploading(false);
      }
    }
  };

  const handleBannerImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setBannerUploading(true);
        setBannerNotice('Optimizing & uploading admission banner...');
        const optimizedUrl = await resizeImageToDataUrl(file, 1280, 720, 0.82);
        if (optimizedUrl) {
          const updated = { ...form, bannerImageUrl: optimizedUrl };
          setForm(updated);
          onUpdateSettings(updated);
          try {
            localStorage.setItem('gtc_settings', JSON.stringify(updated));
            fetch('/api/settings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updated)
            }).catch(() => {});
          } catch (err) {}
          onLogAction('Admission Banner Updated', `Updated admission banner image from ${file.name}`);
          setBannerNotice('✓ Admission Banner saved & applied to live website!');
          setTimeout(() => setBannerNotice(''), 4500);
        }
      } catch (err: any) {
        setBannerNotice('Failed to upload image: ' + (err?.message || 'unknown error'));
      } finally {
        setBannerUploading(false);
      }
    }
  };

  const handleRemoveHero = () => {
    const updated = { ...form, heroImageUrl: '' };
    setForm(updated);
    onUpdateSettings(updated);
    try {
      localStorage.setItem('gtc_settings', JSON.stringify(updated));
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      }).catch(() => {});
    } catch (err) {}
    onLogAction('Hero Banner Removed', 'Removed custom homepage hero banner');
    setHeroNotice('Hero banner removed.');
    setTimeout(() => setHeroNotice(''), 3000);
  };

  const handleRemoveBanner = () => {
    const updated = { ...form, bannerImageUrl: '' };
    setForm(updated);
    onUpdateSettings(updated);
    try {
      localStorage.setItem('gtc_settings', JSON.stringify(updated));
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      }).catch(() => {});
    } catch (err) {}
    onLogAction('Admission Banner Removed', 'Removed custom admission banner');
    setBannerNotice('Admission banner removed.');
    setTimeout(() => setBannerNotice(''), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(form);
    onLogAction('Settings Updated', 'Updated institute settings, logo and social media links');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-extrabold text-slate-900">Institute & Website Settings</h2>
        <p className="text-xs text-slate-500">Manage institute branding logo, contact info, social media handles (Facebook, YouTube, Instagram, Telegram), and SEO metadata.</p>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-2 text-sm font-bold animate-in fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span>All Settings, Social Links & Logo saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-8">
        {/* Section 1: Logo */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-blue-600" />
              <span>Institute Branding & Logo</span>
            </h3>
            {logoNotice && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                logoNotice.includes('Error') || logoNotice.includes('Could not') ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800 animate-in fade-in'
              }`}>
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{logoNotice}</span>
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-white border-2 border-blue-200 overflow-hidden flex items-center justify-center shadow-md shrink-0 relative p-1.5">
              {form.logoUrl ? (
                <img src={form.logoUrl} alt="Institute Logo" className="w-full h-full object-contain" />
              ) : (
                <ImageIcon className="w-10 h-10 text-slate-400" />
              )}
            </div>
            <div className="space-y-3 flex-1 text-center sm:text-left">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Upload or Reupload Institute Logo</h4>
                <p className="text-xs text-slate-500 mt-0.5">Select image file (PNG, JPG, SVG, WebP) from computer or mobile device.</p>
              </div>

              {/* Robust hidden input triggered via ref */}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleLogoChange}
                onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                style={{ display: 'none' }}
              />

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md cursor-pointer transition-all"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose Logo File</span>
                </button>
                {form.logoUrl && (
                  <button
                    type="button"
                    onClick={handleResetLogo}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs transition-all"
                  >
                    Reset to Default Logo
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 1.5: Website Page & Hero Banner Images */}
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-indigo-600" />
            <span>Website Page & Hero Banner Images</span>
          </h3>
          <p className="text-xs text-slate-500 mt-2">
            Upload custom hero banner or background images for your institute website pages.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {/* Hero Banner Image */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-900 text-sm">Homepage Hero / Banner Image</h4>
                {form.heroImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveHero}
                    className="text-xs text-red-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="h-32 rounded-xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shadow-inner relative">
                {form.heroImageUrl ? (
                  <img src={form.heroImageUrl} alt="Hero Banner" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-300" />
                )}
                {heroUploading && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-bold">
                    Optimizing...
                  </div>
                )}
              </div>
              {heroNotice && (
                <div className={`text-xs font-bold p-2.5 rounded-xl border ${heroNotice.includes('✓') ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-blue-50 text-blue-800 border-blue-200'}`}>
                  {heroNotice}
                </div>
              )}
              <div>
                <label className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm cursor-pointer transition-all">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{heroUploading ? 'Uploading...' : 'Upload Hero Image'}</span>
                  <input type="file" accept="image/*" disabled={heroUploading} onChange={handleHeroImageChange} className="hidden" />
                </label>
              </div>
            </div>

            {/* Feature / Announcement Banner Image */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-900 text-sm">Notice / Admission Banner Image</h4>
                {form.bannerImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveBanner}
                    className="text-xs text-red-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="h-32 rounded-xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shadow-inner relative">
                {form.bannerImageUrl ? (
                  <img src={form.bannerImageUrl} alt="Admission Banner" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-300" />
                )}
                {bannerUploading && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-bold">
                    Optimizing...
                  </div>
                )}
              </div>
              {bannerNotice && (
                <div className={`text-xs font-bold p-2.5 rounded-xl border ${bannerNotice.includes('✓') ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-blue-50 text-blue-800 border-blue-200'}`}>
                  {bannerNotice}
                </div>
              )}
              <div>
                <label className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm cursor-pointer transition-all">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{bannerUploading ? 'Uploading...' : 'Upload Banner Image'}</span>
                  <input type="file" accept="image/*" disabled={bannerUploading} onChange={handleBannerImageChange} className="hidden" />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Social Media Links Upload & Edit */}
        <div>
          <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Share2 className="w-5 h-5 text-orange-500" />
                <span>Social Media Links (Follow & Connect Us)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Edit and upload your active profile links for Footer display.</p>
            </div>

            {/* Live Preview Badges matching user's screenshot */}
            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Preview:</span>
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-[#1877F2] text-white flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>
                <div className="w-6 h-6 rounded-lg bg-[#FF0000] text-white flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </div>
                <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div className="w-6 h-6 rounded-lg bg-[#229ED9] text-white flex items-center justify-center">
                  <Send className="w-3 h-3 fill-current" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
            {/* Facebook Link */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                  <span className="w-6 h-6 rounded-lg bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </span>
                  <span>Facebook URL</span>
                </label>
                {form.facebookUrl && (
                  <a 
                    href={form.facebookUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <span>Test</span> <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                placeholder="https://facebook.com/googletypingclassespatna"
                value={form.facebookUrl || ''}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            {/* YouTube Link */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                  <span className="w-6 h-6 rounded-lg bg-[#FF0000] text-white flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </span>
                  <span>YouTube Channel URL</span>
                </label>
                {form.youtubeUrl && (
                  <a 
                    href={form.youtubeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] font-bold text-red-600 hover:text-red-800 flex items-center gap-1"
                  >
                    <span>Test</span> <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                placeholder="https://youtube.com/@googletypingclassespatna"
                value={form.youtubeUrl || ''}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-red-600 font-medium"
              />
            </div>

            {/* Instagram Link */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </span>
                  <span>Instagram URL</span>
                </label>
                {form.instagramUrl && (
                  <a 
                    href={form.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] font-bold text-pink-600 hover:text-pink-800 flex items-center gap-1"
                  >
                    <span>Test</span> <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                placeholder="https://instagram.com/googletypingclasses"
                value={form.instagramUrl || ''}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-pink-500 font-medium"
              />
            </div>

            {/* Telegram Link */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                  <span className="w-6 h-6 rounded-lg bg-[#229ED9] text-white flex items-center justify-center shrink-0">
                    <Send className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <span>Telegram Group / Channel</span>
                </label>
                {form.telegramUrl && (
                  <a 
                    href={form.telegramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1"
                  >
                    <span>Test</span> <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                placeholder="https://t.me/googletypingclasses"
                value={form.telegramUrl || ''}
                onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-sky-500 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Section: Admin Portal Security & Login Credentials */}
        <div className="bg-gradient-to-br from-indigo-950/5 via-slate-50 to-blue-950/5 p-6 rounded-2xl border-2 border-indigo-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-indigo-600" />
              <span>Admin Portal Login Credentials (Change Password)</span>
            </h3>
            {passwordStatus && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                passwordStatus.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800 animate-in fade-in'
              }`}>
                {passwordStatus.type === 'error' ? <AlertCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                <span>{passwordStatus.message}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Admin Login Email</label>
              <input
                type="email"
                placeholder="admin@googletypingclasses.com"
                value={form.adminEmail || 'admin@googletypingclasses.com'}
                onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-600 font-bold text-slate-800 shadow-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Enter current password"
                  value={currentPasswordInput}
                  onChange={(e) => setCurrentPasswordInput(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-600 font-bold text-slate-800 shadow-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Min. 6 characters"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-600 font-bold text-slate-800 shadow-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Re-enter new password"
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-600 font-bold text-slate-800 shadow-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200">
            <span className="text-xs text-slate-600">
              Password hidden for security. Update karke hi naya password sabhi devices par sync ho jayega.
            </span>
            <button
              type="button"
              onClick={handleSavePasswordOnly}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Save & Update Password Now</span>
            </button>
          </div>
        </div>

        {/* Section: Student Referral Earning % (Gift Reward) Settings */}
        <div className="bg-gradient-to-br from-amber-50 via-orange-50/40 to-rose-50/40 p-6 rounded-2xl border-2 border-amber-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200/70 pb-3">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-600" />
              <span>Student Referral Earning % (Gift Reward Settings)</span>
            </h3>
            {referralNotice && (
              <span className="text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 bg-emerald-100 text-emerald-800 animate-in fade-in">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{referralNotice}</span>
              </span>
            )}
          </div>

          <p className="text-xs text-slate-600">
            Yahan se aap student profile me dikhne wala Referral Earning % (Gift ke rup me) enable/disable aur update kar sakte hain. Change karte hi sabhi student profiles par real-time update ho jayega.
          </p>

          <div className="flex items-center justify-between bg-white px-4 py-3.5 rounded-xl border border-amber-200">
            <div>
              <div className="text-sm font-extrabold text-slate-900">Show Referral Gift in Student Profile</div>
              <div className="text-xs text-slate-500">On rakhne par har student ko My Profile me apna referral code & gift % dikhega</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={form.referralEnabled !== false}
                onChange={(e) => setForm({ ...form, referralEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Referral Earning % (Gift Reward %)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  value={form.referralEarningPercent ?? 10}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({
                      ...form,
                      referralEarningPercent: val === '' ? 0 : Math.min(100, Math.max(0, Number(val)))
                    });
                  }}
                  className="w-full bg-white border border-amber-300 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-amber-600 font-extrabold text-slate-900 shadow-sm"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-extrabold text-amber-600">%</span>
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">0% se 100% ke beech set karein</span>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Gift Reward Title
              </label>
              <input
                type="text"
                placeholder="e.g. Referral Gift Reward"
                value={form.referralGiftTitle ?? 'Referral Gift Reward'}
                onChange={(e) => setForm({ ...form, referralGiftTitle: e.target.value })}
                className="w-full bg-white border border-amber-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-600 font-bold text-slate-900 shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Student Profile Message / Terms Note
            </label>
            <textarea
              rows={2}
              placeholder="Apne doston ko institute refer karein..."
              value={form.referralGiftNote ?? 'Apne doston ko institute refer karein. Har safal admission par aapko gift ke rup me referral earning % diya jayega.'}
              onChange={(e) => setForm({ ...form, referralGiftNote: e.target.value })}
              className="w-full bg-white border border-amber-300 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-amber-600 resize-none shadow-sm"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-amber-200/70">
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <span>Live Student Preview:</span>
              <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white font-extrabold px-3 py-1 rounded-full shadow-sm">
                <Gift className="w-3.5 h-3.5" />
                <span>{form.referralEnabled !== false ? `${form.referralEarningPercent ?? 10}% Gift Earning` : 'Hidden'}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={handleSaveReferralSettings}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Save Referral Gift Settings</span>
            </button>
          </div>
        </div>

        {/* Section 3: General Information */}
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3">General Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Institute Name</label>
              <input
                type="text"
                value={form.instituteName}
                onChange={(e) => setForm({ ...form, instituteName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>Contact Email Address</span>
              </label>
              <input
                type="email"
                placeholder="e.g. maasitaniwas@gmail.com"
                value={form.email || ''}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 font-bold text-slate-800"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                This email will be displayed in website footer & contact page.
              </span>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-orange-500" />
                <span>Phone Number</span>
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Helpline Number</span>
              </label>
              <input
                type="text"
                value={form.whatsapp || ''}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 font-bold"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Institute Address</span>
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 font-bold"
            />
          </div>
        </div>

        {/* Section: Student Success Stories & Feedback Management */}
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              <span>Student Success Stories & Feedback Management</span>
            </span>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
              {feedbacks.length} Published
            </span>
          </h3>

          <p className="text-xs text-slate-500 mt-2">
            Add or manage success stories and reviews shown on the website homepage. You can upload student photos and their exam achievements.
          </p>

          {fbSuccess && (
            <div className="mt-3 bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Success story added and published on website successfully!</span>
            </div>
          )}

          {/* Add Success Story Form */}
          <div className="mt-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Plus className="w-4 h-4 text-blue-600" />
              <span>Add New Student Success Story</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Student Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Pooja Kumari"
                  value={newFb.name}
                  onChange={(e) => setNewFb({ ...newFb, name: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Exam / Achievement</label>
                <input
                  type="text"
                  placeholder="e.g. SSC CHSL Typing Selected (54 WPM)"
                  value={newFb.achievement}
                  onChange={(e) => setNewFb({ ...newFb, achievement: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Course Name</label>
                <input
                  type="text"
                  placeholder="e.g. English Typing Masterclass"
                  value={newFb.course}
                  onChange={(e) => setNewFb({ ...newFb, course: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Rating (1 to 5 Stars)</label>
                <select
                  value={newFb.rating}
                  onChange={(e) => setNewFb({ ...newFb, rating: Number(e.target.value) })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars - Excellent)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars - Very Good)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars - Good)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Success Story & Review Comment *</label>
              <textarea
                rows={3}
                placeholder="Write student success review here..."
                value={newFb.comment}
                onChange={(e) => setNewFb({ ...newFb, comment: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-600 resize-none"
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold overflow-hidden shadow-sm shrink-0">
                  {newFb.photo ? (
                    <img src={newFb.photo} alt="Student" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-5 h-5 text-white" />
                  )}
                </div>
                <div>
                  <label className="bg-white border border-slate-300 hover:border-blue-500 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl shadow-sm cursor-pointer inline-flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Student Photo</span>
                    <input type="file" accept="image/*" onChange={handleFeedbackPhotoUpload} className="hidden" />
                  </label>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Passport or success celebration photo</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddFeedback}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs shadow-md transition-all flex items-center gap-2 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Success Story</span>
              </button>
            </div>
          </div>

          {/* List of Existing Success Stories */}
          <div className="mt-4 space-y-3">
            <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Active Published Success Stories ({feedbacks.length})</h4>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {feedbacks.map((fb) => (
                <div key={fb.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                      {fb.photo ? (
                        <img src={fb.photo} alt={fb.name} className="w-full h-full object-cover" />
                      ) : (
                        fb.name.charAt(0)
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="font-extrabold text-slate-900 text-sm">{fb.name}</h5>
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded">
                          {fb.achievement || fb.course}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-1 italic mt-0.5">"{fb.comment}"</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFeedback(fb.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1 transition-all shrink-0"
                    title="Delete Story"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: SEO Metadata */}
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3">SEO & Search Metadata</h3>

          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Website Title Tag</label>
              <input
                type="text"
                value={form.websiteTitle}
                onChange={(e) => setForm({ ...form, websiteTitle: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Meta Description</label>
              <textarea
                rows={3}
                value={form.metaDescription}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Section 5: Environment Variables (.env) Download */}
        <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-700 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700 pb-3">
            <div>
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <FileCode className="w-5 h-5 text-emerald-400" />
                <span>Environment Variables (.env File Download)</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Hostinger ya server deployment ke liye ready `.env` format download ya copy karein. Private keys khali chhode gaye hain — unhe direct hosting panel mein fill karein.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyEnv}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {envCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{envCopied ? 'Copied!' : 'Copy .env'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadEnv}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                {envDownloaded ? <CheckCircle className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>{envDownloaded ? 'Downloaded!' : 'Download .env File'}</span>
              </button>
            </div>
          </div>

          <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-[11px] sm:text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-64">
            {envFileContent}
          </pre>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Save All Settings & Social Media Links</span>
          </button>
        </div>
      </form>
    </div>
  );
};
