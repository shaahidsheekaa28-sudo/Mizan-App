import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: 'AIzaSyDm7YsorNY76PC3Yh1MEhbZnVUaIdSObtE',
  // Normalized from pasted "https://firebaseapp.com" so Google Sign-In popup auth works reliably
  authDomain: 'mizan-app-efc60.firebaseapp.com',
  projectId: 'mizan-app-efc60',
  storageBucket: 'mizan-app-efc60.firebasestorage.app',
  messagingSenderId: '705353685095',
  appId: '1:705353685095:web:ddc584a74cbd6c4b2e1cc2',
  measurementId: 'G-S4ZEMV0G0G',
};

export const app: FirebaseApp = initializeApp(firebaseConfig);

function createFirestoreInstance(firebaseApp: FirebaseApp): Firestore {
  try {
    return initializeFirestore(firebaseApp, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
      experimentalForceLongPolling: true,
    });
  } catch {
    return getFirestore(firebaseApp);
  }
}

export const db: Firestore = createFirestoreInstance(app);
export const auth: Auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isFirestoreOfflineError(error: unknown): boolean {
  const code =
    error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
      ? error.code
      : '';
  const message = error instanceof Error ? error.message : String(error ?? '');
  return (
    code === 'unavailable' ||
    code === 'failed-precondition' ||
    message.includes('the client is offline') ||
    message.includes('client is offline') ||
    message.includes('unavailable')
  );
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  if (isFirestoreOfflineError(error)) {
    console.warn('Firestore offline (will retry when connected):', path);
    throw new Error('FIRESTORE_OFFLINE');
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionChecked = false;

export async function testFirebaseConnection(): Promise<boolean> {
  if (connectionChecked) return true;
  connectionChecked = true;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return false;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    // Permission errors mean Firestore IS reachable and rules are active.
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore appears offline or blocked by the current network.');
      return false;
    }
    return true;
  }
}

void testFirebaseConnection();
