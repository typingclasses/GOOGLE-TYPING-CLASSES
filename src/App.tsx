import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { TypingClasses } from './pages/TypingClasses';
import { ComputerCourses } from './pages/ComputerCourses';
import { Shorthand } from './pages/Shorthand';
import { Certificates } from './pages/Certificates';
import { Results } from './pages/Results';
import { WorkFromHome } from './pages/WorkFromHome';
import { StudentLogin } from './pages/StudentLogin';
import { StudentSignup } from './pages/StudentSignup';
import { StudentDashboard } from './pages/StudentDashboard';
import { TypingTest } from './pages/TypingTest';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';
import { Disclaimer } from './pages/Disclaimer';
import { AboutUs } from './pages/AboutUs';
import { TypingGuides } from './pages/TypingGuides';
import { subscribeToCloudData, saveAppDataToCloud, saveResultToFirestore, saveSettingsToFirestore, saveStudentToFirestore, saveTypingPassageToFirestore, deleteDocumentFromFirestore } from './services/cloudSync';
import { getAllMediaFromIndexedDB, saveMediaToIndexedDB } from './services/indexedDbMedia';

// Admin imports
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminCourses } from './pages/admin/AdminCourses';
import { AdminResults } from './pages/admin/AdminResults';
import { AdminCertificates } from './pages/admin/AdminCertificates';
import { AdminTypingTests } from './pages/admin/AdminTypingTests';
import { AdminWorkFromHome } from './pages/admin/AdminWorkFromHome';
import { AdminEnquiries } from './pages/admin/AdminEnquiries';
import { AdminAnnouncements } from './pages/admin/AdminAnnouncements';
import { AdminMedia } from './pages/admin/AdminMedia';
import { AdminContent } from './pages/admin/AdminContent';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminLogs } from './pages/admin/AdminLogs';
import { AdminSettings } from './pages/admin/AdminSettings';

import { 
  INITIAL_COURSES, 
  INITIAL_STUDENTS, 
  INITIAL_RESULTS, 
  INITIAL_CERTIFICATES, 
  INITIAL_WFH_APPLICATIONS, 
  INITIAL_ENQUIRIES, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_MEDIA, 
  INITIAL_LOGS, 
  INITIAL_SETTINGS,
  INITIAL_TYPING_PASSAGES
} from './data/mockData';
import { TypingPassage } from './types';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [pendingReferralCode, setPendingReferralCode] = useState<string>(() => {
    try {
      const hash = window.location.hash || '';
      const hashQuery = hash.includes('?') ? hash.split('?')[1] : '';
      const hashParams = new URLSearchParams(hashQuery);
      const searchParams = new URLSearchParams(window.location.search);
      const refFromUrl = (hashParams.get('ref') || searchParams.get('ref') || '').trim();
      if (refFromUrl) {
        sessionStorage.setItem('gtc_referral_code', refFromUrl);
        return refFromUrl;
      }
      return sessionStorage.getItem('gtc_referral_code') || '';
    } catch (e) {
      return '';
    }
  });
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem('gtc_student_user') || sessionStorage.getItem('gtc_student_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [adminUser, setAdminUser] = useState<any>(() => {
    const saved = localStorage.getItem('gtc_admin_user') || sessionStorage.getItem('gtc_admin_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'gtc_admin_user') {
        setAdminUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
      if (e.key === 'gtc_student_user') {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Persistent website data synced between Admin and Public
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('gtc_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('gtc_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [results, setResults] = useState(() => {
    const saved = localStorage.getItem('gtc_results');
    return saved ? JSON.parse(saved) : INITIAL_RESULTS;
  });

  const [certificates, setCertificates] = useState(() => {
    const saved = localStorage.getItem('gtc_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [typingTests, setTypingTests] = useState(() => {
    const saved = localStorage.getItem('gtc_typing_tests');
    return saved ? JSON.parse(saved) : [];
  });

  const [typingPassages, setTypingPassages] = useState<TypingPassage[]>(() => {
    const saved = localStorage.getItem('gtc_typing_passages');
    return saved ? JSON.parse(saved) : INITIAL_TYPING_PASSAGES;
  });

  const [wfhApps, setWfhApps] = useState(() => {
    const saved = localStorage.getItem('gtc_wfh_apps');
    return saved ? JSON.parse(saved) : INITIAL_WFH_APPLICATIONS;
  });

  const [enquiries, setEnquiries] = useState(() => {
    const saved = localStorage.getItem('gtc_enquiries');
    return saved ? JSON.parse(saved) : INITIAL_ENQUIRIES;
  });

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('gtc_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [media, setMedia] = useState(() => {
    const saved = localStorage.getItem('gtc_media');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If old unsplash image exists, update it to new official banner
        if (Array.isArray(parsed) && parsed.some((m: any) => m.url && m.url.includes('unsplash.com/photo-1517694712202'))) {
          localStorage.setItem('gtc_media', JSON.stringify(INITIAL_MEDIA));
          return INITIAL_MEDIA;
        }
        return parsed;
      } catch (e) {
        return INITIAL_MEDIA;
      }
    }
    return INITIAL_MEDIA;
  });

  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('gtc_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('gtc_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.email || parsed.email === 'support@googletypingclasses.com') {
          parsed.email = 'maasitaniwas@gmail.com';
        }
        const merged = { ...INITIAL_SETTINGS, ...parsed };
        return merged;
      } catch (e) {
        return INITIAL_SETTINGS;
      }
    }
    return INITIAL_SETTINGS;
  });

  const latestDataRef = useRef({
    courses,
    students,
    results,
    certificates,
    typingTests,
    typingPassages,
    wfhApps,
    enquiries,
    announcements,
    media,
    logs,
    settings,
  });

  const deletedResultIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    latestDataRef.current = {
      courses,
      students,
      results,
      certificates,
      typingTests,
      typingPassages,
      wfhApps,
      enquiries,
      announcements,
      media,
      logs,
      settings,
    };
  }, [courses, students, results, certificates, typingTests, typingPassages, wfhApps, enquiries, announcements, media, logs, settings]);

  const syncAppData = (overrides: Record<string, any> = {}) => {
    const fullData = {
      ...latestDataRef.current,
      ...overrides
    };
    latestDataRef.current = fullData;
    saveAppDataToCloud(fullData);
  };

  const safeSetStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (err) {
      console.warn(`Storage quota exceeded for ${key}, stripping oversized fields...`);
      try {
        if (Array.isArray(data)) {
          const trimmed = data.map((item: any) => {
            if (item && item.documentUrl && item.documentUrl.length > 20000) {
              return { ...item, documentUrl: '' };
            }
            if (item && item.url && item.url.startsWith('data:') && item.url.length > 50000) {
              return { ...item, url: '/official_gtc_banner_1790423250991.jpg' };
            }
            return item;
          });
          localStorage.setItem(key, JSON.stringify(trimmed));
        }
      } catch (e2) {}
    }
  };

  useEffect(() => {
    // Restore persistent media from IndexedDB on startup
    getAllMediaFromIndexedDB().then((idbMedia) => {
      if (idbMedia && idbMedia.length > 0) {
        setMedia((prev: any[]) => {
          const map = new Map<string, any>();
          (prev || []).forEach((item: any) => {
            if (item && item.id) map.set(item.id, item);
          });
          idbMedia.forEach((item: any) => {
            if (item && item.id && !map.has(item.id)) {
              map.set(item.id, item);
            }
          });
          const merged = Array.from(map.values());
          safeSetStorage('gtc_media', merged);
          return merged;
        });
      }
    });

    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '') || '/';
      const [hashPath, hashQuery] = rawHash.split('?');
      const hashParams = new URLSearchParams(hashQuery || '');
      const searchParams = new URLSearchParams(window.location.search);
      const refFromUrl = (hashParams.get('ref') || searchParams.get('ref') || '').trim();

      if (refFromUrl) {
        setPendingReferralCode(refFromUrl);
        try {
          sessionStorage.setItem('gtc_referral_code', refFromUrl);
        } catch (e) {}
      }

      const normalizedPath = hashPath || '/';
      // If a visitor opens a bare link with ?ref=CODE, take them straight to Student Registration
      if (normalizedPath === '/' && refFromUrl) {
        window.location.hash = `/student-signup?ref=${encodeURIComponent(refFromUrl)}`;
        setCurrentPath('/student-signup');
        return;
      }
      setCurrentPath(normalizedPath);
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);

    // Real-time synchronization via Google Cloud Firestore
    const unsubscribeCloud = subscribeToCloudData(
      (data) => {
        if (data.courses) { 
          setCourses(data.courses); 
          safeSetStorage('gtc_courses', data.courses); 
        }
        if (data.students) { 
          setStudents(data.students); 
          safeSetStorage('gtc_students', data.students); 
        }
        if (data.results) {
          const incomingResults = data.results;
          setResults(incomingResults);
          safeSetStorage('gtc_results', incomingResults);
        }
        if (data.certificates) { 
          setCertificates(data.certificates); 
          safeSetStorage('gtc_certificates', data.certificates); 
        }
        if (data.typingTests) { 
          setTypingTests(data.typingTests); 
          safeSetStorage('gtc_typing_tests', data.typingTests); 
        }
        if (data.typingPassages) { 
          setTypingPassages(data.typingPassages); 
          safeSetStorage('gtc_typing_passages', data.typingPassages); 
        }
        if (data.wfhApps) { 
          setWfhApps(data.wfhApps); 
          safeSetStorage('gtc_wfh_apps', data.wfhApps); 
        }
        if (data.enquiries) { 
          setEnquiries(data.enquiries); 
          safeSetStorage('gtc_enquiries', data.enquiries); 
        }
        if (data.announcements) { 
          setAnnouncements(data.announcements); 
          safeSetStorage('gtc_announcements', data.announcements); 
        }
        if (data.media) {
          const incomingMedia = data.media;
          setMedia(incomingMedia);
          safeSetStorage('gtc_media', incomingMedia);
        }
        if (data.logs) { 
          setLogs(data.logs); 
          safeSetStorage('gtc_logs', data.logs); 
        }
        if (data.settings) {
          const merged = { ...INITIAL_SETTINGS, ...data.settings };
          setSettings(merged);
          safeSetStorage('gtc_settings', merged);
        }
      },
      () => ({
        courses,
        students,
        results,
        certificates,
        typingTests,
        typingPassages,
        wfhApps,
        enquiries,
        announcements,
        media,
        logs,
        settings,
      })
    );

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      unsubscribeCloud();
    };
  }, []);

  const handleNavigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path.split('?')[0] || '/');
  };

  const logAction = (action: string, details: string) => {
    const newLog = {
      id: `LOG-${Date.now()}`,
      adminName: adminUser?.name || 'Administrator',
      action,
      details,
      date: new Date().toLocaleString(),
      ipAddress: '192.168.1.50'
    };
    const updated = [newLog, ...logs];
    setLogs(updated);
    safeSetStorage('gtc_logs', updated);
    syncAppData({ logs: updated });
  };

  const handleUpdateCourses = (newC: any[]) => {
    setCourses(newC);
    safeSetStorage('gtc_courses', newC);
    syncAppData({ courses: newC });
  };

  const handleUpdateStudents = (newS: any[]) => {
    setStudents(newS);
    safeSetStorage('gtc_students', newS);
    syncAppData({ students: newS });
  };

  const handleUpdateResults = (newR: any[]) => {
    const currentIds = new Set((newR || []).map(r => r.id));
    results.forEach((r: any) => {
      if (r && r.id && !currentIds.has(r.id)) {
        deletedResultIdsRef.current.add(r.id);
        deleteDocumentFromFirestore('results', r.id);
      }
    });

    setResults(newR);
    safeSetStorage('gtc_results', newR);
    syncAppData({ results: newR });
    newR.forEach((r: any) => {
      if (r && r.id) {
        saveResultToFirestore(r);
      }
    });
  };

  const handleUpdateCertificates = (newC: any[]) => {
    setCertificates(newC);
    safeSetStorage('gtc_certificates', newC);
    syncAppData({ certificates: newC });
  };

  const handleUpdateTypingTests = (newT: any[]) => {
    setTypingTests(newT);
    safeSetStorage('gtc_typing_tests', newT);
    syncAppData({ typingTests: newT });
  };

  const handleUpdateTypingPassages = (newP: TypingPassage[]) => {
    const nextIds = new Set((newP || []).map(p => p.id));
    (typingPassages || []).forEach((oldP: TypingPassage) => {
      if (oldP && oldP.id && !nextIds.has(oldP.id)) {
        deleteDocumentFromFirestore('typing_passages', oldP.id);
      }
    });

    const oldMap = new Map<string, string>();
    (typingPassages || []).forEach((oldP: TypingPassage) => {
      if (oldP && oldP.id) oldMap.set(oldP.id, JSON.stringify(oldP));
    });

    (newP || []).forEach((p: TypingPassage) => {
      if (p && p.id && oldMap.get(p.id) !== JSON.stringify(p)) {
        saveTypingPassageToFirestore(p);
      }
    });

    setTypingPassages(newP);
    safeSetStorage('gtc_typing_passages', newP);
    syncAppData({ typingPassages: newP });
  };

  const handleUpdateWfhApps = (newW: any[]) => {
    setWfhApps(newW);
    safeSetStorage('gtc_wfh_apps', newW);
    syncAppData({ wfhApps: newW });
  };

  const handleUpdateEnquiries = (newE: any[]) => {
    setEnquiries(newE);
    safeSetStorage('gtc_enquiries', newE);
    syncAppData({ enquiries: newE });
  };

  const handleUpdateAnnouncements = (newA: any[]) => {
    setAnnouncements(newA);
    safeSetStorage('gtc_announcements', newA);
    syncAppData({ announcements: newA });
  };

  const handleUpdateMedia = (newM: any[]) => {
    setMedia(newM);
    safeSetStorage('gtc_media', newM);
    syncAppData({ media: newM });
    newM.forEach((item: any) => {
      if (item && item.id) {
        saveMediaToIndexedDB(item);
      }
    });
  };

  const handleUpdateSettings = (newSt: any) => {
    setSettings(newSt);
    latestDataRef.current.settings = newSt;
    safeSetStorage('gtc_settings', newSt);
    fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSt)
    }).catch(() => {});
    saveSettingsToFirestore(newSt);
    syncAppData({ settings: newSt });
  };

  // Sync page title & meta description per route for SEO & AdSense crawlers
  useEffect(() => {
    const metaMap: Record<string, { title: string; desc: string }> = {
      '/': {
        title: 'Google Typing Classes Patna | Typing, Steno & Computer Institute',
        desc: 'Learn English & Hindi Typing (Kruti Dev, Remington Gail), Shorthand, DCA, ADCA & Tally Prime at Google Typing Classes Patna. Practice free typing tests & exam guides.'
      },
      '/about': {
        title: 'About Us | Google Typing Classes Patna (gtclasses.in)',
        desc: 'Learn about Google Typing Classes Patna, our teaching methodology, campus in Tripolia Kathak, Patna, and mission to prepare students for typing & computer exams.'
      },
      '/guides': {
        title: 'Typing Guides & Exam Tips | Google Typing Classes Patna',
        desc: 'Read complete guides on English touch typing, Kruti Dev vs Remington Gail Hindi layouts, SSC CHSL/CGL typing rules, Bihar Civil Court prep & a 30-day practice plan.'
      },
      '/typing-test': {
        title: 'Free Typing Test Practice & Finger Guide | Google Typing Classes',
        desc: 'Practice English touch typing with step-by-step animated finger guides and take timed speed tests with exam passages.'
      },
      '/courses': {
        title: 'Courses & Fees | Google Typing Classes Patna',
        desc: 'Explore English Typing, Hindi Typing, Shorthand, DCA, ADCA, and Tally Prime with GST courses at Google Typing Classes Patna.'
      },
      '/privacy-policy': {
        title: 'Privacy Policy | Google Typing Classes Patna',
        desc: 'Privacy Policy for gtclasses.in covering data collection, cookies, Google AdSense advertising disclosures, and opt-out options.'
      },
      '/terms': {
        title: 'Terms & Conditions | Google Typing Classes Patna',
        desc: 'Terms & Conditions for using gtclasses.in educational resources, typing test tools, and enrolling at Google Typing Classes Patna.'
      },
      '/disclaimer': {
        title: 'Disclaimer | Google Typing Classes Patna',
        desc: 'Trademark independence, exam preparation, advertising, and affiliate disclosures for Google Typing Classes Patna (gtclasses.in).'
      },
      '/contact': {
        title: 'Contact Us | Google Typing Classes Patna',
        desc: 'Visit or contact Google Typing Classes at Tripolia Kathak, Patna, Bihar – 800007. Call +91 9471085404 for admissions and batch timings.'
      }
    };
    const isAdm = currentPath.startsWith('/admin');
    if (isAdm) {
      document.title = 'Admin Portal | Google Typing Classes Patna';
      return;
    }
    const meta = metaMap[currentPath] || metaMap['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.desc);
    }
  }, [currentPath]);

  // Check if current path is an admin route
  const isAdminRoute = currentPath.startsWith('/admin');

  if (isAdminRoute) {
    if (currentPath === '/admin/login') {
      return (
        <AdminLogin 
          onNavigate={handleNavigate} 
          onAdminLogin={(adm) => {
            const sessionData = { ...adm, token: 'gtc_admin_token_' + Date.now() };
            setAdminUser(sessionData);
            localStorage.setItem('gtc_admin_user', JSON.stringify(sessionData));
            sessionStorage.setItem('gtc_admin_user', JSON.stringify(sessionData));
            logAction('Admin Login', 'Successfully logged into admin portal.');
          }} 
        />
      );
    }

    if (!adminUser) {
      // Redirect to admin login if not authenticated
      window.location.hash = '/admin/login';
      return (
        <AdminLogin 
          onNavigate={handleNavigate} 
          onAdminLogin={(adm) => {
            const sessionData = { ...adm, token: 'gtc_admin_token_' + Date.now() };
            setAdminUser(sessionData);
            localStorage.setItem('gtc_admin_user', JSON.stringify(sessionData));
            sessionStorage.setItem('gtc_admin_user', JSON.stringify(sessionData));
            logAction('Admin Login', 'Successfully logged into admin portal.');
          }} 
        />
      );
    }

    const renderAdminPage = () => {
      switch (currentPath) {
        case '/admin':
        case '/admin/dashboard':
          return (
            <AdminDashboard 
              onNavigate={handleNavigate} 
              data={{ students, courses, results, certificates, typingTests, wfhApps, enquiries, announcements }} 
            />
          );
        case '/admin/students':
          return <AdminStudents students={students} onUpdateStudents={handleUpdateStudents} onLogAction={logAction} settings={settings} />;
        case '/admin/courses':
          return <AdminCourses courses={courses} onUpdateCourses={handleUpdateCourses} onLogAction={logAction} />;
        case '/admin/results':
          return <AdminResults results={results} onUpdateResults={handleUpdateResults} onLogAction={logAction} />;
        case '/admin/certificates':
          return <AdminCertificates certificates={certificates} onUpdateCertificates={handleUpdateCertificates} onLogAction={logAction} />;
        case '/admin/typing-tests':
          return (
            <AdminTypingTests 
              typingTests={typingTests} 
              onUpdateTypingTests={handleUpdateTypingTests} 
              typingPassages={typingPassages}
              onUpdateTypingPassages={handleUpdateTypingPassages}
              onLogAction={logAction} 
            />
          );
        case '/admin/work-from-home':
          return <AdminWorkFromHome wfhApps={wfhApps} onUpdateWfhApps={handleUpdateWfhApps} onLogAction={logAction} />;
        case '/admin/enquiries':
          return <AdminEnquiries enquiries={enquiries} onUpdateEnquiries={handleUpdateEnquiries} onLogAction={logAction} />;
        case '/admin/announcements':
          return <AdminAnnouncements announcements={announcements} onUpdateAnnouncements={handleUpdateAnnouncements} onLogAction={logAction} />;
        case '/admin/media':
          return <AdminMedia media={media} onUpdateMedia={handleUpdateMedia} onLogAction={logAction} />;
        case '/admin/content':
          return <AdminContent onLogAction={logAction} />;
        case '/admin/users':
          return <AdminUsers onLogAction={logAction} />;
        case '/admin/logs':
          return <AdminLogs logs={logs} />;
        case '/admin/settings':
          return <AdminSettings settings={settings} onUpdateSettings={handleUpdateSettings} onLogAction={logAction} />;
        default:
          return (
            <AdminDashboard 
              onNavigate={handleNavigate} 
              data={{ students, courses, results, certificates, typingTests, wfhApps, enquiries, announcements }} 
            />
          );
      }
    };

    return (
      <AdminLayout 
        currentPath={currentPath} 
        onNavigate={handleNavigate} 
        adminUser={adminUser}
        adminEmail={settings.adminEmail}
        currentAdminPassword={settings.adminPassword}
        onChangeAdminPassword={(newPassword, newEmail) => {
          const updatedSettings = {
            ...settings,
            adminEmail: newEmail || settings.adminEmail || 'admin@googletypingclasses.com',
            adminPassword: newPassword
          };
          handleUpdateSettings(updatedSettings);
          logAction('Admin Password Updated', `Admin login credentials updated for ${updatedSettings.adminEmail}`);
        }}
        onAdminLogout={() => {
          logAction('Admin Logout', 'Logged out of admin console.');
          setAdminUser(null);
          localStorage.removeItem('gtc_admin_user');
          sessionStorage.removeItem('gtc_admin_user');
          handleNavigate('/admin/login');
        }}
      >
        {renderAdminPage()}
      </AdminLayout>
    );
  }

  // Public Website Routes
  const renderPublicPage = () => {
    switch (currentPath) {
      case '/':
        return <Home onNavigate={handleNavigate} courses={courses} announcements={announcements} media={media} settings={settings} />;
      case '/about':
        return <AboutUs onNavigate={handleNavigate} settings={settings} />;
      case '/guides':
        return <TypingGuides onNavigate={handleNavigate} />;
      case '/courses':
        return <Courses onNavigate={handleNavigate} courses={courses} />;
      case '/typing':
        return <TypingClasses onNavigate={handleNavigate} />;
      case '/computer-courses':
        return <ComputerCourses onNavigate={handleNavigate} />;
      case '/shorthand':
        return <Shorthand onNavigate={handleNavigate} />;
      case '/certificates':
        return <Certificates onNavigate={handleNavigate} certificates={certificates} />;
      case '/results':
        return <Results onNavigate={handleNavigate} results={results} />;
      case '/work-from-home':
        return <WorkFromHome onNavigate={handleNavigate} wfhApps={wfhApps} onAddWfhApp={(app) => {
          const updated = [app, ...wfhApps];
          setWfhApps(updated);
          localStorage.setItem('gtc_wfh_apps', JSON.stringify(updated));
          syncAppData({ wfhApps: updated });
        }} />;
      case '/student-login':
        return <StudentLogin onNavigate={handleNavigate} onLogin={(userData) => {
          setUser(userData);
          localStorage.setItem('gtc_student_user', JSON.stringify(userData));
        }} />;
      case '/student-signup':
        return <StudentSignup
          onNavigate={handleNavigate}
          courses={courses}
          initialReferralCode={pendingReferralCode}
          onLogin={(userData) => {
            setUser(userData);
            setPendingReferralCode('');
            try {
              sessionStorage.removeItem('gtc_referral_code');
            } catch (e) {}
            localStorage.setItem('gtc_student_user', JSON.stringify(userData));
            const newSt = { ...userData, status: 'Active' };
            const updatedSt = [newSt, ...students];
            setStudents(updatedSt);
            localStorage.setItem('gtc_students', JSON.stringify(updatedSt));
            saveStudentToFirestore(newSt);
            syncAppData({ students: updatedSt });
          }}
        />;
      case '/student-dashboard':
        return <StudentDashboard
          user={user}
          settings={settings}
          students={students}
          onNavigate={handleNavigate}
          onUpdateUser={(updatedUser) => {
            setUser(updatedUser);
            localStorage.setItem('gtc_student_user', JSON.stringify(updatedUser));
            const updatedList = students.map((st: any) =>
              st.id === updatedUser.id ? { ...st, ...updatedUser } : st
            );
            setStudents(updatedList);
            safeSetStorage('gtc_students', updatedList);
            saveStudentToFirestore(updatedUser);
            syncAppData({ students: updatedList });
          }}
          onLogout={() => {
            setUser(null);
            localStorage.removeItem('gtc_student_user');
            handleNavigate('/');
          }}
        />;
      case '/typing-test':
        return <TypingTest onNavigate={handleNavigate} user={user} passages={typingPassages} onSaveTestScore={(score) => {
          const updated = [score, ...typingTests];
          setTypingTests(updated);
          localStorage.setItem('gtc_typing_tests', JSON.stringify(updated));
          syncAppData({ typingTests: updated });
        }} />;
      case '/contact':
        return <Contact onNavigate={handleNavigate} settings={settings} onAddEnquiry={(enq) => {
          const updated = [enq, ...enquiries];
          setEnquiries(updated);
          localStorage.setItem('gtc_enquiries', JSON.stringify(updated));
          syncAppData({ enquiries: updated });
        }} />;
      case '/privacy-policy':
        return <PrivacyPolicy onNavigate={handleNavigate} />;
      case '/terms':
        return <Terms onNavigate={handleNavigate} />;
      case '/disclaimer':
        return <Disclaimer onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} courses={courses} announcements={announcements} media={media} settings={settings} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
      <Navbar 
        currentPath={currentPath} 
        onNavigate={handleNavigate} 
        user={user} 
        settings={settings}
        onLogout={() => {
          setUser(null);
          localStorage.removeItem('gtc_student_user');
          handleNavigate('/');
        }} 
      />
      
      <main className="flex-grow">
        {renderPublicPage()}
      </main>

      <Footer onNavigate={handleNavigate} settings={settings} />
    </div>
  );
}
