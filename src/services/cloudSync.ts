import { 
  doc, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  collection, 
  getDocs,
  Unsubscribe
} from 'firebase/firestore';
import { db } from '../firebase';

export interface AppSyncData {
  courses?: any[];
  students?: any[];
  results?: any[];
  certificates?: any[];
  typingTests?: any[];
  typingPassages?: any[];
  wfhApps?: any[];
  enquiries?: any[];
  announcements?: any[];
  media?: any[];
  logs?: any[];
  settings?: any;
  updatedAt?: number;
}

const SYNC_CHANNEL_NAME = 'gtc_sync_channel';
let broadcastChannel: BroadcastChannel | null = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    broadcastChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
  }
} catch (e) {}

function isFirestoreAvailable(): boolean {
  return true;
}

function handleFirestoreError(err: any, context: string) {
  const msg = err?.message || String(err);
  if (!msg.includes('offline')) {
    console.warn(`[Firestore Realtime Sync] (${context}):`, err);
  }
}

export function sanitizeDocId(id: any): string {
  if (!id) return `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return String(id).replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120);
}

/**
 * Deeply sanitizes any object to prevent Firestore "Unsupported field value: undefined" errors
 */
export function cleanFirestoreData(obj: any): any {
  if (obj === null || obj === undefined) return '';
  if (typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => cleanFirestoreData(item)).filter(item => item !== undefined);
  }
  const clean: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      if (typeof value === 'object' && value !== null) {
        clean[key] = cleanFirestoreData(value);
      } else {
        clean[key] = value;
      }
    } else {
      clean[key] = '';
    }
  }
  return clean;
}

/**
 * Save an individual student directly into the 'students' collection in Firestore
 */
export async function saveStudentToFirestore(student: any, merge = true): Promise<void> {
  if (!student) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(student.id || student.regNo);
    const cleaned = cleanFirestoreData(student);
    await setDoc(doc(db, 'students', docId), cleaned, merge ? { merge: true } : {});
  } catch (err) {
    handleFirestoreError(err, 'student sync');
  }
}

/**
 * Save an individual student enquiry directly into the 'enquiries' collection in Firestore
 */
export async function saveEnquiryToFirestore(enquiry: any): Promise<void> {
  if (!enquiry) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(enquiry.id);
    const cleaned = cleanFirestoreData(enquiry);
    await setDoc(doc(db, 'enquiries', docId), cleaned, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'enquiry sync');
  }
}

/**
 * Save an individual course directly into the 'courses' collection in Firestore
 */
export async function saveCourseToFirestore(course: any): Promise<void> {
  if (!course) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(course.id);
    const cleaned = cleanFirestoreData(course);
    await setDoc(doc(db, 'courses', docId), cleaned, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'course sync');
  }
}

/**
 * Save an individual result directly into the 'results' collection in Firestore
 */
export async function saveResultToFirestore(result: any): Promise<void> {
  if (!result || !result.id) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(result.id);
    const toSave: Record<string, any> = { ...result };
    
    // Convert undefined fields to safe defaults
    if (!toSave.documentUrl || (typeof toSave.documentUrl === 'string' && toSave.documentUrl.startsWith('data:') && toSave.documentUrl.length > 50000)) {
      toSave.documentUrl = '';
    }
    if (toSave.documentName === undefined) toSave.documentName = '';
    if (toSave.documentType === undefined) toSave.documentType = '';
    if (toSave.englishSpeed === undefined) toSave.englishSpeed = '';
    if (toSave.hindiSpeed === undefined) toSave.hindiSpeed = '';
    if (toSave.marks === undefined) toSave.marks = '';
    if (toSave.accuracy === undefined) toSave.accuracy = '';
    if (toSave.dob === undefined) toSave.dob = '';
    if (toSave.registrationNo === undefined) toSave.registrationNo = '';
    if (toSave.status === undefined) toSave.status = 'Passed';
    if (toSave.achievement === undefined) toSave.achievement = `Cleared ${toSave.course || 'Examination'}`;
    if (toSave.certificateStatus === undefined) toSave.certificateStatus = 'Available';
    if (toSave.published === undefined) toSave.published = true;

    const cleaned = cleanFirestoreData(toSave);
    await setDoc(doc(db, 'results', docId), cleaned, { merge: true });
    console.info(`[Firestore Sync] Result document '${docId}' synced successfully.`);
  } catch (err) {
    handleFirestoreError(err, 'result sync');
  }
}

/**
 * Save an individual certificate directly into the 'certificates' collection in Firestore
 */
export async function saveCertificateToFirestore(cert: any): Promise<void> {
  if (!cert) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(cert.id || cert.certNo);
    const cleaned = cleanFirestoreData(cert);
    await setDoc(doc(db, 'certificates', docId), cleaned, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'certificate sync');
  }
}

/**
 * Save institute settings directly into the 'settings' collection in Firestore
 */
export async function saveSettingsToFirestore(settings: any): Promise<void> {
  if (!settings) return;
  if (!isFirestoreAvailable()) return;
  try {
    const cleaned = cleanFirestoreData(settings);
    await setDoc(doc(db, 'settings', 'institute_settings'), cleaned, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'settings sync');
  }
}

/**
 * Save WFH application directly into the 'wfh_applications' collection in Firestore
 */
export async function saveWfhAppToFirestore(app: any): Promise<void> {
  if (!app) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(app.id);
    await setDoc(doc(db, 'wfh_applications', docId), app, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'WFH app sync');
  }
}

/**
 * Save Media file item into 'media' collection in Firestore
 */
export async function saveMediaItemToFirestore(item: any): Promise<void> {
  if (!item) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(item.id);
    await setDoc(doc(db, 'media', docId), item, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'media sync');
  }
}

/**
 * Save an individual typing passage directly into the 'typing_passages' collection in Firestore
 */
export async function saveTypingPassageToFirestore(passage: any): Promise<void> {
  if (!passage || !passage.id) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(passage.id);
    const cleaned = cleanFirestoreData(passage);
    await setDoc(doc(db, 'typing_passages', docId), cleaned, { merge: true });
  } catch (err) {
    handleFirestoreError(err, 'typing passage sync');
  }
}

/**
 * Delete a document from a collection in Firestore
 */
export async function deleteDocumentFromFirestore(collectionName: string, id: any): Promise<void> {
  if (!collectionName || !id) return;
  if (!isFirestoreAvailable()) return;
  try {
    const docId = sanitizeDocId(id);
    await deleteDoc(doc(db, collectionName, docId));
  } catch (err) {
    handleFirestoreError(err, `delete from ${collectionName}`);
  }
}

/**
 * Subscribe to Real-Time Updates via Firebase Cloud Firestore, local BroadcastChannel, and server API.
 */
export function subscribeToCloudData(
  onData: (data: AppSyncData) => void,
  initialFallback?: () => AppSyncData
) {
  let active = true;
  const unsubs: Unsubscribe[] = [];

  // Helper to safely dispatch updates
  const dispatchUpdate = (partialData: AppSyncData) => {
    if (!active) return;
    onData(partialData);
  };

  // 1. Listen to Global App Data Snapshot in Firestore
  try {
    const docRef = doc(db, 'app_data', 'gtc_global_data');
    const unsubGlobal = onSnapshot(
      docRef,
      (snapshot) => {
        if (!active) return;
        if (snapshot.exists()) {
          const remote = snapshot.data() as AppSyncData;
          if (remote) {
            // Dedicated collections (results, students, courses, certificates, media, announcements)
            // have their own live onSnapshot listeners! Do NOT let a stale global snapshot overwrite them!
            const { 
              results: _r, 
              students: _s, 
              courses: _c, 
              certificates: _cert, 
              announcements: _a, 
              media: _m,
              typingPassages: _tp,
              ...rest 
            } = remote;
            dispatchUpdate(rest);
          }
        } else if (initialFallback) {
          const fallback = initialFallback();
          saveAppDataToCloud(fallback);
        }
      },
      (error) => {
        handleFirestoreError(error, 'global snapshot listener');
      }
    );
    unsubs.push(unsubGlobal);
  } catch (err) {
    handleFirestoreError(err, 'listen to gtc_global_data');
  }

  // 2. Listen to Settings Collection ('settings/institute_settings')
  try {
    const settingsRef = doc(db, 'settings', 'institute_settings');
    const unsubSettings = onSnapshot(
      settingsRef,
      (snapshot) => {
        if (!active) return;
        if (snapshot.exists()) {
          const settingsData = snapshot.data();
          if (settingsData) {
            dispatchUpdate({ settings: settingsData });
          }
        }
      },
      (error) => {
        handleFirestoreError(error, 'settings listener');
      }
    );
    unsubs.push(unsubSettings);
  } catch (err) {
    handleFirestoreError(err, 'listen to settings');
  }

  // 3. Listen to Students Collection for instant real-time student additions/updates/deletions
  try {
    const studentsCol = collection(db, 'students');
    const unsubStudents = onSnapshot(
      studentsCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          dispatchUpdate({ students: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'students listener');
      }
    );
    unsubs.push(unsubStudents);
  } catch (err) {
    handleFirestoreError(err, 'listen to students');
  }

  // 4. Listen to Courses Collection for instant real-time course updates
  try {
    const coursesCol = collection(db, 'courses');
    const unsubCourses = onSnapshot(
      coursesCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          dispatchUpdate({ courses: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'courses listener');
      }
    );
    unsubs.push(unsubCourses);
  } catch (err) {
    handleFirestoreError(err, 'listen to courses');
  }

  // 5. Listen to Results Collection for instant real-time result verification
  try {
    const resultsCol = collection(db, 'results');
    
    // Initial fetch to populate results immediately
    getDocs(resultsCol)
      .then((snap) => {
        if (!active) return;
        if (!snap.empty) {
          const list = snap.docs.map(d => ({ ...d.data(), id: d.id }));
          list.sort((a: any, b: any) => String(b.id || '').localeCompare(String(a.id || '')));
          dispatchUpdate({ results: list });
        }
      })
      .catch((err) => handleFirestoreError(err, 'initial getDocs results'));

    const unsubResults = onSnapshot(
      resultsCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          // Sort results descending so newly added results appear right at the top
          list.sort((a: any, b: any) => {
            const idA = String(a.id || '');
            const idB = String(b.id || '');
            return idB.localeCompare(idA);
          });
          dispatchUpdate({ results: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'results listener');
      }
    );
    unsubs.push(unsubResults);
  } catch (err) {
    handleFirestoreError(err, 'listen to results');
  }

  // 6. Listen to Certificates Collection
  try {
    const certCol = collection(db, 'certificates');
    const unsubCert = onSnapshot(
      certCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          dispatchUpdate({ certificates: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'certificates listener');
      }
    );
    unsubs.push(unsubCert);
  } catch (err) {
    handleFirestoreError(err, 'listen to certificates');
  }

  // 7. Listen to Announcements Collection
  try {
    const annCol = collection(db, 'announcements');
    const unsubAnn = onSnapshot(
      annCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          dispatchUpdate({ announcements: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'announcements listener');
      }
    );
    unsubs.push(unsubAnn);
  } catch (err) {
    handleFirestoreError(err, 'listen to announcements');
  }

  // 8. Listen to Media Collection
  try {
    const mediaCol = collection(db, 'media');
    const unsubMedia = onSnapshot(
      mediaCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          dispatchUpdate({ media: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'media listener');
      }
    );
    unsubs.push(unsubMedia);
  } catch (err) {
    handleFirestoreError(err, 'listen to media');
  }

  // 8b. Listen to Typing Passages Collection for unlimited real-time exam passages
  try {
    const passagesCol = collection(db, 'typing_passages');
    getDocs(passagesCol)
      .then((snap) => {
        if (!active) return;
        if (!snap.empty) {
          const list = snap.docs.map(d => ({ ...d.data(), id: d.id }));
          list.sort((a: any, b: any) => String(b.id || '').localeCompare(String(a.id || '')));
          dispatchUpdate({ typingPassages: list });
        }
      })
      .catch((err) => handleFirestoreError(err, 'initial getDocs typing_passages'));

    const unsubPassages = onSnapshot(
      passagesCol,
      (snapshot) => {
        if (!active) return;
        if (!snapshot.empty) {
          const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
          list.sort((a: any, b: any) => String(b.id || '').localeCompare(String(a.id || '')));
          dispatchUpdate({ typingPassages: list });
        }
      },
      (error) => {
        handleFirestoreError(error, 'typing_passages listener');
      }
    );
    unsubs.push(unsubPassages);
  } catch (err) {
    handleFirestoreError(err, 'listen to typing_passages');
  }

  // 9. Fetch initial backup data from server API
  fetch('/api/data')
    .then((res) => {
      if (res.ok) return res.json();
      return null;
    })
    .then((serverData) => {
      if (!active) return;
      if (serverData && Object.keys(serverData).length > 0) {
        // Do NOT overwrite collections with stale server data
        const { 
          results: _r, 
          students: _s, 
          courses: _c, 
          certificates: _cert, 
          announcements: _a, 
          media: _m,
          typingPassages: _tp,
          ...rest 
        } = serverData;
        dispatchUpdate(rest);
      } else if (initialFallback) {
        const fallback = initialFallback();
        saveAppDataToCloud(fallback);
      }
    })
    .catch(() => {
      if (initialFallback) {
        const fallback = initialFallback();
        dispatchUpdate(fallback);
      }
    });

  // 10. Listen to BroadcastChannel across browser tabs
  const handleBroadcast = (event: MessageEvent) => {
    if (!active) return;
    if (event.data && typeof event.data === 'object') {
      dispatchUpdate(event.data as AppSyncData);
    }
  };

  if (broadcastChannel) {
    broadcastChannel.addEventListener('message', handleBroadcast);
  }

  return () => {
    active = false;
    unsubs.forEach(unsub => {
      try { unsub(); } catch (e) {}
    });
    if (broadcastChannel) {
      broadcastChannel.removeEventListener('message', handleBroadcast);
    }
  };
}

/**
 * Save updated application state to both master snapshot and distinct Firestore collections
 */
export async function saveAppDataToCloud(data: AppSyncData): Promise<void> {
  try {
    data.updatedAt = Date.now();

    // 1. Notify other open tabs immediately via BroadcastChannel
    if (broadcastChannel) {
      try {
        broadcastChannel.postMessage(data);
      } catch (e) {}
    }

    // 2. Central Snapshot Document: Prepare a safe, un-bloated copy with only defined fields
    if (isFirestoreAvailable()) {
      try {
        const safeSnapshot: Record<string, any> = {
          updatedAt: data.updatedAt
        };

        if (data.courses !== undefined) safeSnapshot.courses = data.courses;
        if (data.students !== undefined) safeSnapshot.students = data.students;
        if (data.results !== undefined) {
          safeSnapshot.results = data.results.map((r: any) => {
            if (r.documentUrl && r.documentUrl.length > 5000) {
              return { ...r, documentUrl: '' };
            }
            return r;
          });
        }
        if (data.certificates !== undefined) safeSnapshot.certificates = data.certificates;
        if (data.typingTests !== undefined) safeSnapshot.typingTests = data.typingTests;
        if (data.typingPassages !== undefined) {
          // Keep compact summary in master snapshot while full unlimited text lives in 'typing_passages' collection
          safeSnapshot.typingPassages = data.typingPassages.slice(0, 20).map((p: any) => ({
            ...p,
            text: typeof p.text === 'string' && p.text.length > 2000 ? p.text.slice(0, 2000) : (p.text || '')
          }));
        }
        if (data.wfhApps !== undefined) safeSnapshot.wfhApps = data.wfhApps;
        if (data.enquiries !== undefined) safeSnapshot.enquiries = data.enquiries;
        if (data.announcements !== undefined) safeSnapshot.announcements = data.announcements;
        if (data.logs !== undefined) safeSnapshot.logs = data.logs.slice(0, 50);

        if (data.settings !== undefined) {
          safeSnapshot.settings = { ...data.settings };
        }

        if (data.media !== undefined) {
          safeSnapshot.media = data.media
            .filter(m => m && m.id && m.url && !m.url.includes('...[full stored'))
            .map(m => ({ ...m }));
        }

        const docRef = doc(db, 'app_data', 'gtc_global_data');
        const cleanedSnapshot = cleanFirestoreData(safeSnapshot);
        await setDoc(docRef, cleanedSnapshot, { merge: true });
      } catch (firebaseErr) {
        handleFirestoreError(firebaseErr, 'master snapshot write');
      }
    }

    // 3. Persistent backup to server /api/data and /api/settings
    fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).catch(() => {});

    if (data.settings) {
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.settings),
      }).catch(() => {});
    }

  } catch (err) {
    console.warn('Realtime sync general notice:', err);
  }
}
