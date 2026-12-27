import {
  doc,
  getDoc,
  getDocFromCache,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import type { NoorState } from './db';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
} from './firebase';

const SYNC_LOCAL_KEYS = [
  'mizan_names99_memorized',
  'mizan_kids_quran_progress',
  'mizan_quran_quiz_best',
  'mizan_hifz_plan_v1',
  'mizan_esslce_stats_v1',
  'mizan_free_notes_bookmarks_v1',
  'mizan_study_planner_v1',
  'mizan_hijri_offset',
] as const;

export interface CloudSyncMeta {
  updatedAtIso: string | null;
  studentCount: number;
  hifzCount: number;
}

export async function signInWithGoogleForSync(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  return result.user;
}

export async function registerWithEmail(
  fullName: string,
  email: string,
  password: string
): Promise<User> {
  const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = fullName.trim();
  if (cleanName) {
    await updateProfile(result.user, { displayName: cleanName });
  }
  return result.user;
}

export async function resetPasswordByEmail(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function signOutFromSync(): Promise<void> {
  await signOut(auth);
}

export async function saveUserProfile(user: User): Promise<void> {
  const profilePath = `users/${user.uid}`;
  const nowIso = new Date().toISOString();
  try {
    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        ownerUid: user.uid,
        displayName: (user.displayName ?? '').slice(0, 120),
        email: (user.email ?? '').slice(0, 200),
        photoURL: (user.photoURL ?? '').slice(0, 500),
        lastLoginAtIso: nowIso,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return;
    }
    handleFirestoreError(error, OperationType.WRITE, profilePath);
  }
}

function mainDocRef(uid: string) {
  return doc(db, 'users', uid, 'mizan', 'main');
}

function progressDocRef(uid: string) {
  return doc(db, 'users', uid, 'mizan', 'study_progress');
}

function collectLocalProgress(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of SYNC_LOCAL_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null) out[key] = val;
    } catch {
      // ignore storage errors
    }
  }
  return out;
}

function applyLocalProgress(data: Record<string, unknown>): void {
  for (const key of SYNC_LOCAL_KEYS) {
    const val = data[key];
    if (typeof val === 'string') {
      try {
        localStorage.setItem(key, val);
      } catch {
        // ignore storage errors
      }
    }
  }
}

export async function getCloudSyncMeta(uid: string): Promise<CloudSyncMeta | null> {
  const path = `users/${uid}/mizan/main`;
  const parseMeta = (data: Record<string, unknown>): CloudSyncMeta => ({
    updatedAtIso: typeof data.updatedAtIso === 'string' ? data.updatedAtIso : null,
    studentCount: Array.isArray(data.students) ? data.students.length : 0,
    hifzCount: Array.isArray(data.hifzLogs) ? data.hifzLogs.length : 0,
  });
  try {
    const snap = await getDoc(mainDocRef(uid));
    if (!snap.exists()) return null;
    return parseMeta(snap.data() as Record<string, unknown>);
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      try {
        const cached = await getDocFromCache(mainDocRef(uid));
        if (!cached.exists()) return null;
        return parseMeta(cached.data() as Record<string, unknown>);
      } catch {
        return null;
      }
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function pushStateToCloud(
  uid: string,
  state: NoorState
): Promise<CloudSyncMeta> {
  const mainPath = `users/${uid}/mizan/main`;
  const progressPath = `users/${uid}/mizan/study_progress`;
  const updatedAtIso = new Date().toISOString();

  // Strip any oversized or undefined fields before writing to Firestore (< 1 MB doc limit)
  const sanitizedMain = JSON.parse(
    JSON.stringify({
      schemaVersion: 1,
      ownerUid: uid,
      updatedAtIso,
      settings: state.settings,
      students: state.students,
      attendance: state.attendance,
      fees: state.fees,
      hifzLogs: state.hifzLogs,
      scores: state.scores,
      timetable: state.timetable,
      resources: state.resources,
    })
  );

  try {
    await setDoc(mainDocRef(uid), {
      ...sanitizedMain,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, mainPath);
  }

  try {
    await setDoc(progressDocRef(uid), {
      ownerUid: uid,
      updatedAtIso,
      updatedAt: serverTimestamp(),
      entries: collectLocalProgress(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, progressPath);
  }

  return {
    updatedAtIso,
    studentCount: state.students.length,
    hifzCount: state.hifzLogs.length,
  };
}

export async function pullStateFromCloud(
  uid: string,
  fallbackSettings: NoorState['settings']
): Promise<{ state: NoorState; updatedAtIso: string | null } | null> {
  const mainPath = `users/${uid}/mizan/main`;
  const progressPath = `users/${uid}/mizan/study_progress`;

  let mainSnap;
  try {
    mainSnap = await getDoc(mainDocRef(uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, mainPath);
  }

  if (!mainSnap.exists()) return null;

  const data = mainSnap.data() as Partial<NoorState> & { updatedAtIso?: string };
  const restored: NoorState = {
    settings: { ...fallbackSettings, ...(data.settings ?? {}) },
    students: Array.isArray(data.students) ? data.students : [],
    attendance: Array.isArray(data.attendance) ? data.attendance : [],
    fees: Array.isArray(data.fees) ? data.fees : [],
    hifzLogs: Array.isArray(data.hifzLogs) ? data.hifzLogs : [],
    scores: Array.isArray(data.scores) ? data.scores : [],
    timetable: Array.isArray(data.timetable) ? data.timetable : [],
    resources: Array.isArray(data.resources) ? data.resources : [],
  };

  try {
    const progressSnap = await getDoc(progressDocRef(uid));
    if (progressSnap.exists()) {
      const pData = progressSnap.data() as { entries?: Record<string, unknown> };
      if (pData.entries && typeof pData.entries === 'object') {
        applyLocalProgress(pData.entries);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, progressPath);
  }

  return {
    state: restored,
    updatedAtIso: typeof data.updatedAtIso === 'string' ? data.updatedAtIso : null,
  };
}
