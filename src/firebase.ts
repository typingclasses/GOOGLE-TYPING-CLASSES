import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setLogLevel } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Silence verbose internal logs
try {
  setLogLevel('error');
} catch (e) {}

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Simple connectivity check
getDoc(doc(db, 'test', 'connection')).catch(() => {});


